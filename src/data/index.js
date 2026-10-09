import trueTea from "./trueTea";
import floralHerbal from "./floralHerbal";
import modernTea from "./modernTea";
import culturalTea from "./culturalTea";

export const teasByWorld = {
  "true-tea": trueTea,
  "floral-herbal": floralHerbal,
  "modern-tea": modernTea,
  "cultural-tea": culturalTea,
};

const teas = [...trueTea, ...floralHerbal, ...modernTea, ...culturalTea];
export default teas;
