const r = require("raylib");

const screen = () => {
  return { height: 400, width: 1600, fps: 60, title: "Typing Tutor" };
};
const sentence = () => {
  return { x: 20, y: 150, fontSize: 32, color: r.GRAY };
};

const textBox = () => {
  return { x: 20, y: 150, height: 100, width: 1600, color: r.WHITE };
};

const userInput = () => {
  return { x: 20, y: 150, fontSize: 32, color: r.BLACK };
};

const wpmProp = () => {
  return { x: 300, y: 100, font: 24, color: r.BLACK };
};

const accuracyProp = () => {
  return { x: 700, y: 100, font: 24, color: r.BLACK };
};

const blinkProp = () => {
  return { x: 15, y: 148, font: 32, color: r.BLACK };
};

const createInititalTypingState = () => {
  return { isStart: false, isComplete: false, frameCounter: 0 };
};

const createInitialWordState = () => {
  return { inputText: [], inputWord: "" };
};
const createInitialResult = () => {
  return { time: 0, wordPerMinute: 0, accuracy: 0 };
};

const createInitialSentenceState = () => {
  return { mismatch: 0, sentenceIndex: 0 };
};

const config = () => {
  return {
    sentence,
    textBox,
    userInput,
    screen,
    wpmProp,
    accuracyProp,
    blinkProp,
    createInitialWordState,
    createInititalTypingState,
    createInitialResult,
    createInitialSentenceState,
  };
};

module.exports = {
  config,
};
