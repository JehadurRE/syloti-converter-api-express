// src/converters/sylotiConverter.js

const mappings = {
  vowels: [
    { bangla: "অ", syloti: "ꠅ" },
    { bangla: "আ", syloti: "ꠀ" },
    { bangla: "ই", syloti: "ꠁ" },
    { bangla: "ঈ", syloti: "ꠁ" },
    { bangla: "উ", syloti: "ꠃ" },
    { bangla: "ঊ", syloti: "ꠃ" },
    { bangla: "এ", syloti: "ꠄ" },
    { bangla: "ঐ", syloti: "ꠅꠁ" },
    { bangla: "ও", syloti: "ꠅ" },
    { bangla: "ঔ", syloti: "ꠅꠃ" },
  ],
  consonants: [
    { bangla: "ক", syloti: "ꠇ" },
    { bangla: "খ", syloti: "ꠈ" },
    { bangla: "গ", syloti: "ꠉ" },
    { bangla: "ঘ", syloti: "ꠊ" },
    { bangla: "ঙ", syloti: "ꠋ" },
    { bangla: "চ", syloti: "ꠌ" },
    { bangla: "ছ", syloti: "ꠍ" },
    { bangla: "জ", syloti: "ꠎ" },
    { bangla: "ঝ", syloti: "ꠏ" },
    { bangla: "ট", syloti: "ꠐ" },
    { bangla: "ঠ", syloti: "ꠑ" },
    { bangla: "ড", syloti: "ꠒ" },
    { bangla: "ঢ", syloti: "ꠓ" },
    { bangla: "ত", syloti: "ꠔ" },
    { bangla: "থ", syloti: "ꠕ" },
    { bangla: "দ", syloti: "ꠖ" },
    { bangla: "ধ", syloti: "ꠗ" },
    { bangla: "ন", syloti: "ꠘ" },
    { bangla: "প", syloti: "ꠙ" },
    { bangla: "ফ", syloti: "ꠚ" },
    { bangla: "ব", syloti: "ꠛ" },
    { bangla: "ভ", syloti: "ꠜ" },
    { bangla: "ম", syloti: "ꠝ" },
    { bangla: "য", syloti: "ꠎ" },
    { bangla: "র", syloti: "ꠞ" },
    { bangla: "য়", syloti: "ꠅ" },
    { bangla: "ল", syloti: "ꠟ" },
    { bangla: "শ", syloti: "ꠡ" },
    { bangla: "স", syloti: "ꠡ" },
    { bangla: "ষ", syloti: "ꠡ" },
    { bangla: "হ", syloti: "ꠢ" },
  ],
  numbers: [
    { bangla: "০", syloti: "০" },
    { bangla: "১", syloti: "I" },
    { bangla: "২", syloti: "ᚴ" },
    { bangla: "৩", syloti: "৩" },
    { bangla: "৪", syloti: "ᑲ" },
    { bangla: "৫", syloti: "☽" },
    { bangla: "৬", syloti: "ᑯ" },
    { bangla: "৭", syloti: "V" },
    { bangla: "৮", syloti: "8" },
    { bangla: "৯", syloti: "৭" },
    { bangla: "0", syloti: "০" },
    { bangla: "1", syloti: "I" },
    { bangla: "2", syloti: "ᚴ" },
    { bangla: "3", syloti: "৩" },
    { bangla: "4", syloti: "ᑲ" },
    { bangla: "5", syloti: "☽" },
    { bangla: "6", syloti: "ᑯ" },
    { bangla: "7", syloti: "V" },
    { bangla: "8", syloti: "8" },
    { bangla: "9", syloti: "৭" },
  ],
  vowelSigns: [
    { bangla: "া", syloti: "ꠣ" },
    { bangla: "ি", syloti: "ꠤ" },
    { bangla: "ী", syloti: "ꠤ" },
    { bangla: "ু", syloti: "ꠥ" },
    { bangla: "ূ", syloti: "ꠥ" },
    { bangla: "ে", syloti: "ꠦ" },
    { bangla: "ো", syloti: "ꠧ" },
    { bangla: "ৈ", syloti: "ꠧꠁ" },
    { bangla: "ৌ", syloti: "ꠧꠃ" },
    { bangla: "্", syloti: "꠆" },
  ],
};

// Bangla to Syloti Nagri mapping
const banglaToSylotiMap = new Map();
mappings.vowels.forEach(({ bangla, syloti }) => banglaToSylotiMap.set(bangla, syloti));
mappings.consonants.forEach(({ bangla, syloti }) => banglaToSylotiMap.set(bangla, syloti));
[
  { "া": "ꠣ", "ি": "ꠤ", "ী": "ꠤ", "ু": "ꠥ", "ূ": "ꠥ", "ে": "ꠦ", "ো": "ꠧ", "ৈ": "ꠧꠁ", "ৌ": "ꠧꠃ", "্": "꠆" },
  { "ং": "ꠋ", "ঃ": "ꠂ", "ঁ": "꠪", "ৎ": "ꠔ", "য়": "ꠁ", "ড়": "ꠠ", "ঢ়": "ꠠ", "ঞ": "ꠘ", "ণ": "ꠘ" },
  { "০": "০", "১": "I", "২": "ᚴ", "৩": "৩", "৪": "ᑲ", "৫": "☽", "৬": "ᑯ", "৭": "V", "৮": "8", "৯": "৭", "0": "০", "1": "I", "2": "ᚴ", "3": "৩", "4": "ᑲ", "5": "☽", "6": "ᑯ", "7": "V", "8": "8", "9": "৭" },
  { "।": "*", "॥": "॥", " ": " " },
].forEach(obj => Object.entries(obj).forEach(([key, value]) => banglaToSylotiMap.set(key, value)));

// Syloti Nagri to Bangla mapping
const sylotiToBanglaMap = new Map();
mappings.vowels.forEach(({ syloti, bangla }) => sylotiToBanglaMap.set(syloti, bangla));
mappings.consonants.forEach(({ syloti, bangla }) => sylotiToBanglaMap.set(syloti, bangla));
Object.entries({
  "ꠣ": "া", "ꠤ": "ি", "ꠥ": "ু", "ꠦ": "ে", "ꠧ": "ো", "ꠧꠁ": "ৈ", "ꠧꠃ": "ৌ", "꠆": "্", "ꠋ": "ং", "ꠂ": "ঃ",
}).forEach(([key, value]) => sylotiToBanglaMap.set(key, value));

// Phonetic to Syloti Nagri mapping
const phoneticToSylotiMap = new Map();
[
  { k: "ꠇ", K: "ꠇ", g: "ꠉ", G: "ꠉ", c: "ꠌ", C: "ꠌ", j: "ꠎ", J: "ꠎ", t: "ꠔ", T: "ꠔ", d: "ꠖ", D: "ꠖ", n: "ꠘ", N: "ꠘ", p: "ꠙ", P: "ꠙ", f: "ꠚ", F: "ꠚ", b: "ꠛ", B: "ꠛ", m: "ꠝ", M: "ꠝ", r: "ꠞ", R: "ꠞ", l: "ꠟ", L: "ꠟ", s: "ꠡ", S: "ꠡ", h: "ꠢ", H: "ꠢ", y: "ꠎ", Y: "ꠎ", v: "ꠛ", V: "ꠛ", w: "ꠛ", W: "ꠛ", z: "ꠎ", Z: "ꠎ" },
  { kh: "ꠈ", Kh: "ꠈ", KH: "ꠈ", gh: "ꠊ", Gh: "ꠊ", GH: "ꠊ", ch: "ꠍ", Ch: "ꠍ", CH: "ꠍ", jh: "ꠏ", Jh: "ꠏ", JH: "ꠏ", th: "ꠕ", Th: "ꠕ", TH: "ꠕ", dh: "ꠗ", Dh: "ꠗ", DH: "ꠗ", ph: "ꠚ", Ph: "ꠚ", PH: "ꠚ", bh: "ꠜ", Bh: "ꠜ", BH: "ꠜ", sh: "ꠡ", Sh: "ꠡ", SH: "ꠡ", ng: "ꠋ", Ng: "ꠋ", NG: "ꠋ" },
  { a: "ꠀ", A: "ꠀ", i: "ꠁ", I: "ꠁ", u: "ꠃ", U: "ꠃ", e: "ꠄ", E: "ꠄ", o: "ꠅ", O: "ꠅ" },
  { a: "", i: "ꠤ", u: "ꠥ", e: "ꠦ", o: "ꠧ", aa: "ꠣ", ā: "ꠣ", ee: "ꠤ", ī: "ꠤ", oo: "ꠥ", ū: "ꠥ", ai: "ꠧꠁ", oi: "ꠧꠁ", au: "ꠧꠃ", ou: "ꠧꠃ" },
  { "0": "০", "1": "I", "2": "ᚴ", "3": "৩", "4": "ᑲ", "5": "☽", "6": "ᑯ", "7": "V", "8": "8", "9": "৭" },
  { " ": " ", ".": "*", ",": ",", "!": "!", "?": "?", ";": ";", ":": ":", "'": "'", '"': '"', "-": "-", "(": "(", ")": ")", "[": "[", "]": "]", "{": "{", "}": "}", "/": "/", "\\": "\\", "@": "@", "#": "#", "%": "%", "&": "&", "+": "+", "=": "=", "<": "<", ">": ">", "^": "^", "_": "_", "|": "|", "~": "~", "`": "`", "$": "$", "*": "*" },
  { ami: "ꠀꠝꠤ", Ami: "ꠀꠝꠤ", amar: "ꠀꠝꠣꠞ", Amar: "ꠀꠝꠣꠞ", tumi: "ꠔꠥꠝꠤ", Tumi: "ꠔꠥꠝꠤ", valo: "ꠛꠣꠟꠧ", Valo: "ꠛꠣꠟꠧ", bhalo: "ꠜꠣꠟꠧ", Bhalo: "ꠜꠣꠟꠧ", kemon: "ꠇꠦꠝꠘ", Kemon: "ꠇꠦꠝꠘ", aso: "ꠀꠡꠧ", Aso: "ꠀꠡꠧ", achi: "ꠀꠍꠤ", Achi: "ꠀꠍꠤ", asi: "ꠀꠡꠤ", Asi: "ꠀꠡꠤ", achhi: "ꠀꠍꠤ", Achhi: "ꠀꠍꠤ", nam: "ꠘꠣꠝ", Nam: "ꠘꠣꠝ", naam: "ꠘꠣꠝ", Naam: "ꠘꠣꠝ", syloti: "ꠡꠤꠟꠐꠤ", Syloti: "ꠡꠤꠟꠐꠤ", sylheti: "ꠡꠤꠟꠦꠐꠤ", Sylheti: "ꠡꠤꠟꠦꠐꠤ", nagri: "ꠘꠣꠉꠞꠤ", Nagri: "ꠘꠣꠉꠞꠤ", bangla: "ꠛꠣꠁꠋꠟꠣ", Bangla: "ꠛꠣꠁꠋꠟꠣ", bangladesh: "ꠛꠣꠁꠋꠟꠣꠖꠦꠡ", Bangladesh: "ꠛꠣꠁꠋꠟꠣꠖꠦꠡ" },
].forEach(obj => Object.entries(obj).forEach(([key, value]) => phoneticToSylotiMap.set(key, value)));

function banglaToSyloti(text) {
  if (!text) return "";
  let result = "";
  let index = 0;
  while (index < text.length) {
    if (index + 1 < text.length) {
      let pair = text.slice(index, index + 2);
      if (banglaToSylotiMap.has(pair)) {
        result += banglaToSylotiMap.get(pair);
        index += 2;
        continue;
      }
    }
    let char = text[index];
    result += banglaToSylotiMap.has(char) ? banglaToSylotiMap.get(char) : char;
    index++;
  }
  return result;
}

function sylotiToBangla(text) {
  if (!text) return "";
  let result = "";
  let index = 0;
  while (index < text.length) {
    if (index + 1 < text.length) {
      let pair = text[index] + text[index + 1];
      if (sylotiToBanglaMap.has(pair)) {
        result += sylotiToBanglaMap.get(pair);
        index += 2;
        continue;
      }
    }
    let char = text[index];
    result += sylotiToBanglaMap.has(char) ? sylotiToBanglaMap.get(char) : char;
    index++;
  }
  return result;
}

function phoneticToSyloti(text) {
  if (!text) return "";
  if (phoneticToSylotiMap.has(text)) return phoneticToSylotiMap.get(text);
  const words = text.split(/\s+/);
  const result = [];
  for (let word of words) {
    if (phoneticToSylotiMap.has(word)) {
      result.push(phoneticToSylotiMap.get(word));
      continue;
    }
    let converted = "";
    let index = 0;
    while (index < word.length) {
      if (index + 2 < word.length) {
        let trigram = word.substring(index, index + 3);
        if (phoneticToSylotiMap.has(trigram)) {
          converted += phoneticToSylotiMap.get(trigram);
          index += 3;
          continue;
        }
      }
      if (index + 1 < word.length) {
        let digram = word.substring(index, index + 2);
        if (phoneticToSylotiMap.has(digram)) {
          converted += phoneticToSylotiMap.get(digram);
          index += 2;
          continue;
        }
      }
      let char = word[index];
      let nextChar = index + 1 < word.length ? word[index + 1] : null;
      const isConsonant = /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/.test(char);
      const isVowel = /[aeiouAEIOU]/.test(char);
      if (isConsonant && nextChar && /[aeiouAEIOU]/.test(nextChar) && nextChar.toLowerCase() !== "a") {
        if (phoneticToSylotiMap.has(char)) converted += phoneticToSylotiMap.get(char);
        const vowel = nextChar.toLowerCase();
        if (phoneticToSylotiMap.has(vowel)) {
          const vowelMap = { i: "ꠤ", u: "ꠥ", e: "ꠦ", o: "ꠧ" };
          if (vowelMap[vowel]) converted += vowelMap[vowel];
        }
        index += 2;
        continue;
      }
      if (isConsonant && nextChar && nextChar.toLowerCase() === "a") {
        if (index + 2 < word.length && word[index + 2].toLowerCase() === "a") {
          if (phoneticToSylotiMap.has(char)) converted += phoneticToSylotiMap.get(char) + "ꠣ";
          index += 3;
        } else {
          if (phoneticToSylotiMap.has(char)) converted += phoneticToSylotiMap.get(char);
          index += 2;
        }
        continue;
      }
      if (isConsonant && (!nextChar || /[bcdfghjklmnpqrstvwxyzBCDFGHJKLMNPQRSTVWXYZ]/.test(nextChar))) {
        if (phoneticToSylotiMap.has(char)) converted += phoneticToSylotiMap.get(char);
        index++;
        continue;
      }
      if (isVowel) {
        const vowel = char.toLowerCase();
        if (nextChar && nextChar.toLowerCase() === vowel) {
          const doubleVowel = vowel + vowel;
          if (phoneticToSylotiMap.has(doubleVowel)) {
            converted += phoneticToSylotiMap.get(doubleVowel);
          } else if (phoneticToSylotiMap.has(vowel)) {
            converted += vowel === "a" ? "ꠀꠣ" : phoneticToSylotiMap.get(vowel);
          }
          index += 2;
        } else if (phoneticToSylotiMap.has(vowel)) {
          converted += phoneticToSylotiMap.get(vowel);
          index++;
        }
        continue;
      }
      converted += phoneticToSylotiMap.has(char) ? phoneticToSylotiMap.get(char) : char;
      index++;
    }
    result.push(converted);
  }
  return result.join(" ");
}

module.exports = {
  banglaToSyloti,
  sylotiToBangla,
  phoneticToSyloti,
};