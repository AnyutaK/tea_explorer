

import { writeFile, access } from "node:fs/promises";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
const articles = {
  // TRUE TEA — 22

  "pu-erh": "Pu'er tea",
  "silver-needle": "Baihao Yinzhen",
  "jasmine-tea": "Jasmine tea",
  "longjing": "Longjing tea",
  "oolong": "Oolong",
  "black-tea": "Black tea",
  "white-tea": "White tea",
  "green-tea": "Green tea",
  "darjeeling": "Darjeeling tea",
  "assam": "Assam tea",
  "nilgiri": "Nilgiri tea",
  "matcha": "Matcha",
  "sencha": "Sencha",
  "hojicha": "Hojicha",
  "genmaicha": "Genmaicha",
  "gyokuro": "Gyokuro",
  "tieguanyin": "Tieguanyin",
  "da-hong-pao": "Da Hong Pao",
  "lapsang-souchong": "Lapsang souchong",
  "keemun": "Keemun",
  "earl-grey": "Earl Grey tea",
  "fermented-tea": "Fermented tea",

  // FLORAL & HERBAL — 16

  "chamomile": "Chamomile",
  "hibiscus": "Hibiscus tea",
  "butterfly-pea": "Butterfly pea flower tea",
  "peppermint": "Mint tea",
  "rose": "Rose",
  "lavender-tea": "Lavandula",
  "cherry-blossom-tea": "Sakurayu",
  "jasmine-blossom-infusion": "Jasminum sambac",
  "chrysanthemum-tea": "Chrysanthemum tea",
  "lemongrass-tea": "Cymbopogon citratus",
  "ginger-tea": "Ginger tea",
  "lemon-balm": "Lemon balm",
  "elderflower-tea": "Sambucus nigra",
  "strawberry-tea": "Strawberry",
  "raspberry-leaf-tea": "Rubus idaeus",
  "rooibos": "Rooibos",

  // MODERN TEA — 8

  "bubble-tea": "Bubble tea",
  "fruit-tea": "Fruit tea",
  "milk-tea": "Milk tea",
  "cheese-tea": "Cheese tea",
  "brown-sugar-milk-tea": "Bubble tea",
  "matcha-latte": "Matcha latte",
  "sparkling-tea": "Sparkling tea",
  "cold-brew-tea": "Iced tea",

  // CULTURAL TEA — 13

  "masala-chai": "Masala chai",
  "kashmiri-pink-tea": "Noon chai",
  "irani-chai": "Irani chai",
  "turkish-tea": "Tea in Turkey",
  "moroccan-mint-tea": "Maghrebi mint tea",
  "yerba-mate": "Mate (drink)",
  "tibetan-butter-tea": "Butter tea",
  "thai-tea": "Thai tea",
  "thai-milk-tea": "Thai tea",
  "hong-kong-milk-tea": "Hong Kong-style milk tea",
  "russian-caravan-tea": "Russian Caravan",
  "english-breakfast-tea": "English breakfast tea",
  "afternoon-tea": "Afternoon tea",
  "kashmiri-kahwa": "Kahwah",
};

const headers = {
  "User-Agent": "TeaExplorer/1.0 (educational portfolio project)",
};

const sleep = (ms) =>
  new Promise((resolve) => setTimeout(resolve, ms));

function cleanText(text = "") {
  return text
    .replace(/<[^>]*>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, " ")
    .trim();
}

async function fetchJSON(endpoint, params) {
  const url = `${endpoint}?${new URLSearchParams(params)}`;

  const response = await fetch(url, { headers });

  if (response.status === 429) {
    const error = new Error("Wikimedia rate limit reached");
    error.status = 429;
    error.retryAfter = response.headers.get("Retry-After");
    throw error;
  }

  if (!response.ok) {
    throw new Error(`HTTP ${response.status}`);
  }

  return response.json();
}

async function getTeaImage(title) {
  const articleData = await fetchJSON(
    "https://en.wikipedia.org/w/api.php",
    {
      action: "query",
      titles: title,
      prop: "pageimages",
      piprop: "thumbnail|name",
      pithumbsize: "800",
      pilicense: "free",
      redirects: "1",
      format: "json",
    }
  );

  const page = Object.values(
    articleData.query?.pages || {}
  )[0];

  if (!page?.thumbnail?.source || !page.pageimage) {
    return null;
  }

  await sleep(5000);

  const imageData = await fetchJSON(
    "https://commons.wikimedia.org/w/api.php",
    {
      action: "query",
      titles: `File:${page.pageimage}`,
      prop: "imageinfo",
      iiprop: "url|extmetadata",
      iiextmetadatafilter:
        "Artist|LicenseShortName|LicenseUrl|UsageTerms|Attribution|Restrictions",
      format: "json",
    }
  );

  const imagePage = Object.values(
    imageData.query?.pages || {}
  )[0];

  const info = imagePage?.imageinfo?.[0];
  if (!info) return null;

  const meta = info.extmetadata || {};

  const credit = cleanText(
    meta.Attribution?.value || meta.Artist?.value
  );

  const license = cleanText(
    meta.LicenseShortName?.value
  );

  if (!credit || !license) return null;

  // Only retain recognizable reusable licenses.
  const reusable =
    /^(CC BY(?:-SA)? [1-4]\.\d|CC0|Public domain)/i
      .test(license);

  if (!reusable || meta.Restrictions?.value) {
    return null;
  }

  return {
    url: page.thumbnail.source,
    alt: `Illustration associated with ${page.title}`,
    credit,
    source: info.descriptionurl,
    license,
    licenseUrl:
      meta.LicenseUrl?.value || info.descriptionurl,
    article:
      "https://en.wikipedia.org/wiki/" +
      encodeURIComponent(page.title.replaceAll(" ", "_")),
  };
}


async function generateImages() {
  const outputPath = "src/data/teaImages.generated.js";

  let teaImages = {};
  const missing = [];
  const cache = new Map();

  // Restore previously collected images.
  try {
    await access(outputPath);

    const existing = await import(
      pathToFileURL(resolve(outputPath)).href
    );

    teaImages = { ...existing.default };

    console.log(
      `Resuming with ${Object.keys(teaImages).length} existing images.`
    );
  } catch {
    console.log("Starting a new image collection.");
  }

  async function saveProgress() {
    const output =
      "// Generated from Wikipedia and Wikimedia Commons\n\n" +
      "const teaImages = " +
      JSON.stringify(teaImages, null, 2) +
      ";\n\nexport default teaImages;\n";

    await writeFile(outputPath, output);
  }

  for (const [id, title] of Object.entries(articles)) {
    // Do not request images we already have.
    if (teaImages[id]) {
      console.log(`Skipping: ${id} — already collected`);
      continue;
    }

    try {
      console.log(`Fetching: ${id}`);

      let image;

      if (cache.has(title)) {
        image = cache.get(title);
      } else {
        image = await getTeaImage(title);
        cache.set(title, image);
      }

      if (image) {
        teaImages[id] = image;

        // Save immediately after every successful image.
        await saveProgress();

        console.log(
          `  ✓ Found image (${Object.keys(teaImages).length}/59)`
        );
      } else {
        missing.push(id);
        console.log("  — No suitable image found");
      }
    } catch (error) {
      if (error.status === 429) {
        console.log("\nRate limit reached.");
        console.log("Progress has been saved.");

        if (error.retryAfter) {
          console.log(
            `Retry-After: ${error.retryAfter}`
          );
        }

        console.log(
          "Stop here and resume the script later."
        );

        break;
      }

      missing.push(id);
      console.log(`  ✗ ${error.message}`);
    }

    // Conservative delay between teas.
    await sleep(10000);
  }

  await saveProgress();

  const remaining = Object.keys(articles).filter(
    (id) => !teaImages[id]
  );

  console.log("\n==========================");
  console.log("Image collection progress");
  console.log(`Found: ${Object.keys(teaImages).length}/59`);
  console.log(`Remaining: ${remaining.length}`);
  console.log("Remaining entries:", remaining);
  console.log("==========================");
}


generateImages();
// node scripts/fetchTeaImages.mjs