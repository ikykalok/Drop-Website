import fs from "node:fs";
import path from "node:path";

const REQUIRED_LOCALES = [
  "en", "hi", "es", "fr", "de", "pt", "it", "nl", "ru", "uk",
  "pl", "tr", "ar", "he", "fa", "bn", "ur", "pa", "gu", "mr",
  "ta", "te", "kn", "ml", "ne", "th", "vi", "id", "ms", "fil",
  "zh-CN", "zh-TW", "ja", "ko", "sv", "no", "da", "fi", "el", "cs",
  "sk", "hu", "ro", "bg", "hr", "sr", "sw", "am", "ha", "yo"
];

const NAMESPACES = [
  "common", "navigation", "homepage", "categories", "tools", "settings", "errors"
];

let errors = 0;

for (const locale of REQUIRED_LOCALES) {
  for (const ns of NAMESPACES) {
    const p = path.join("locales", locale, `${ns}.json`);
    if (!fs.existsSync(p)) {
      console.error(`Missing: ${p}`);
      errors++;
      continue;
    }
    const enObj = JSON.parse(fs.readFileSync(path.join("locales", "en", `${ns}.json`), "utf8"));
    const locObj = JSON.parse(fs.readFileSync(p, "utf8"));
    for (const key of Object.keys(enObj)) {
      if (locObj[key] === undefined || locObj[key] === null || locObj[key] === "") {
        console.error(`Missing or empty key ${locale}/${ns}.${key}`);
        errors++;
      }
    }
  }
}

if (errors > 0) {
  console.error(`Validation failed with ${errors} error(s).`);
  process.exit(1);
}

console.log(`Validated all ${REQUIRED_LOCALES.length} locales x ${NAMESPACES.length} namespaces with 0 missing keys.`);
