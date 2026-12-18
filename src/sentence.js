const r = require("raylib");
const { randomNumber } = require("./matrix");
const { targetSentences } = require("./data");
const { config } = require("./config");
const { resetInput } = require("./input");

const generateRandomSentence = (sentences) => {
  const pos = Math.floor(randomNumber(0, sentences.length));
  return sentences[pos];
};

const getSentence = (sentence) => {
  return generateRandomSentence(sentence);
};

const createTargetText = ({ data, font, x, y, color }) => {
  return { data, font, x, y, color };
};

const drawTargetText = (sentence) => {
  const { data, x, y, font, color } = sentence;

  r.DrawTextEx(font.style, data, { x, y }, font.size, 0, color);
};

const createRandomTargetText = (fontStyle) => {
  const { sentence } = config();

  const data = getSentence(targetSentences);
  return createTargetText({
    data,
    font: { size: sentence().fontSize, style: fontStyle },
    x: sentence().x,
    y: sentence().y,
    color: sentence().color,
  });
};

const resetResultState = () => {
  return config().createInitialResult();
};

const resetTypingState = () => {
  return config().createInititalTypingState();
};

const refreshTypingSession = (world) => {
  world.targetText = createRandomTargetText(world.fontStyle);
  world.word = resetInput();
  world.sentenceState = resetSentenceState();
  world.result = resetResultState();
  world.typing = resetTypingState();
};

const resetSentenceState = () => {
  return config().createInitialSentenceState();
};

module.exports = {
  createTargetText,
  drawTargetText,
  getSentence,
  refreshTypingSession,
  createRandomTargetText,
  resetSentenceState,
};
