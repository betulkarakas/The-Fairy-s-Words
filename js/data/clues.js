const _NORMALIZED_CLUES = {};
for (const [k, v] of Object.entries(ALL_300_WORDS)) {
  _NORMALIZED_CLUES[k.toUpperCase().replace(/İ/g, 'I')] = v;
}

function getClue(word) {
  const key = word.toUpperCase().replace(/İ/g, 'I');
  if (_NORMALIZED_CLUES[key]) return _NORMALIZED_CLUES[key];
  return `"${word}" kelimesini bul`;
}
