/* jshint esversion: 6 */

// Normalize input: lowercase, remove accents/diacritics, keep only letters/numbers
function normalize(phrase) {
  if (typeof phrase !== "string") return "";

  // 1) lowercase
  let s = phrase.toLowerCase();

  // 2) remove accents like ú/ū (NFD splits base+diacritic; then strip combining marks)
  s = s.normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // 3) keep only letters/numbers (a–z, 0–9)
  return s
    .split("")
    .filter(ch => /[a-z0-9]/.test(ch))
    .join("");
}

// Two-pointer check (Goku vs Vegeta showdown from both ends!)
function isPalindrome(word) {
  let l = 0, r = word.length - 1;
  while (l < r) {
    if (word[l] !== word[r]) return false;
    l++; r--;
  }
  return true;
}

// Fusion dance: normalize + check
function validatePalindrome(input) {
  const clean = normalize(input);
  return isPalindrome(clean);
}

module.exports = validatePalindrome;
