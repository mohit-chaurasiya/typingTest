const randomNumber = (min, max) => {
  return Math.random() * (max - min) + min;
};

const calculateWPM = (elapsedTime, characterCount) => {
  const CHARACTERS_PER_WORD = 5;
  const SECONDS_PER_MINUTE = 60;

  const wordCount = characterCount / CHARACTERS_PER_WORD;
  const elapsedMinutes = elapsedTime / SECONDS_PER_MINUTE;

  return Math.floor(wordCount / elapsedMinutes);
};

const calculateAccuracy = (mismatch, total) => {
  const PERCENTAGE_MULTIPLIER = 100;
  const correctAccuracy = ((total - mismatch) / total) * PERCENTAGE_MULTIPLIER;

  return Math.round(correctAccuracy);
};

module.exports = {
  randomNumber,
  calculateWPM,
  calculateAccuracy,
};
