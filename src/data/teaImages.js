
import generatedImages from "./teaImages.generated.js";
function commonsImage(file, alt, credit, license, licenseUrl) {
  return {
    url: `https://commons.wikimedia.org/wiki/Special:FilePath/${encodeURIComponent(file)}?width=800`,
    alt,
    credit,
    source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file)}`,
    license,
    licenseUrl,
  };
}

const teaImages = {...generatedImages, "peppermint": commonsImage(
  "Peppermint tea.jpg",
  "Brewed peppermint tea",
  "einalem",
  "CC BY-SA 2.0",
  "https://creativecommons.org/licenses/by-sa/2.0/"
),

"lavender-tea": commonsImage(
  "Day 86 A good day for curling up (436910145).jpg",
  "A cup of red lavender tea",
  "Mayr",
  "CC BY 2.0",
  "https://creativecommons.org/licenses/by/2.0/"
),

"cheese-tea": commonsImage(
  "Regiustea Cheese Brown Sugar.jpg",
  "Brown sugar milk drink topped with cheese foam",
  "Vincent60030",
  "CC BY-SA 4.0",
  "https://creativecommons.org/licenses/by-sa/4.0/"
),

"sparkling-tea": commonsImage(
  "Sparkling Hibiscus Iced Tea with Raspberry & Tarragon - GAIL's 2025-07-14.jpg",
  "Sparkling hibiscus iced tea with raspberry and tarragon",
  "Andy Li",
  "CC0 1.0",
  "https://creativecommons.org/publicdomain/zero/1.0/"
),

"russian-caravan-tea": commonsImage(
  "Mongol camels. Wellcome L0056721.jpg",
  "Historic caravan transporting black tea to Russia in 1871",
  "John Thomson / Wellcome Library, London",
  "CC BY 4.0",
  "https://creativecommons.org/licenses/by/4.0/"
),

};

export default teaImages;
