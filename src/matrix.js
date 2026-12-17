const randomNumber = (min, max) => {
  return Math.random() * (max - min) + min;
};

const wpm = (time, length) => {
  const word = length / 5;
  const min = time / 60;

  return Math.floor(word / min);
};

const accuracy = (mismatch, total) => {
  const correctAccuracy = ((total - mismatch) / total) * 100;
  return Math.round(correctAccuracy);
};

module.exports = {
  randomNumber,
  wpm,
  accuracy,
};
