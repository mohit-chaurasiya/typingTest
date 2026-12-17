const r = require("raylib");
const { randomNumber } = require("./matrix");
const d = require("./data");
const config = require("./config");

const generateRandomSentence = (words) => {
  const pos = Math.floor(randomNumber(0, words.length));
  return words[pos];
};

const getSentence = (words) => {
  const rawSentence = generateRandomSentence(words);
  return rawSentence;
};

const create = ({ data, font, x, y, color }) => {
  return { data, font, x, y, color };
};

const draw = (sentence) => {
  const { data, x, y, font, color } = sentence;

  r.DrawTextEx(font.style, data, { x, y }, font.size, 0, color);
};

const refresh = (world) => {
  data = getSentence(d.words);
  world.targetText = create({
    data,
    font: { size: config.sentence.fontSize, style: world.fontStyle },
    x: config.sentence.x,
    y: config.sentence.y,
    color: config.sentence.color,
  });
};

const resetTargetText = (world) => {
  data = getSentence(d.words);
  world.targetText = create({
    data,
    font: { size: config.sentence.fontSize, style: world.fontStyle },
    x: config.sentence.x,
    y: config.sentence.y,
    color: config.sentence.color,
  });
};

const resetSentenceState = (sentenceState) => {
  sentenceState.mismatch = 0;
  sentenceState.sentenceIndex = 0;
};

module.exports = {
  create,
  draw,
  getSentence,
  refresh,
  resetTargetText,
  resetSentenceState,
};
