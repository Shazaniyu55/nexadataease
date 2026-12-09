// Keep CATEGORIES in line with server/hire.js
export const PRO_CATS = [
  ["web", "Web development"], ["mobile", "Mobile development"], ["data", "Data analysis"], ["uiux", "UI/UX design"],
  ["admin", "Admin & virtual assistance"], ["marketing", "Marketing & content"], ["finance", "Accounting & finance"],
  ["support", "Customer support"], ["other", "Other"],
];
export const proCat = (id) => (PRO_CATS.find((c) => c[0] === id) || [])[1] || id;
export const MODES = [["remote", "Remote"], ["onsite", "On-site"], ["hybrid", "Hybrid"]];
export const modeName = (id) => (MODES.find((m) => m[0] === id) || [])[1] || id;