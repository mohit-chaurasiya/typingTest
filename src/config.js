const r = require("raylib");

const screen = {
  height: 400,
  width: 1600,
  fps: 60,
  title: "Typing Tutor",
};
const sentence = {
  x: 20,
  y: 150,
  fontSize: 32,
  color: r.GRAY,
};

const textBox = {
  x: 20,
  y: 150,
  height: 100,
  width: screen.width,
  color: r.WHITE,
};

const userInput = () => {
  return {
    x: 20,
    y: 150,
    fontSize: 32,
    color: r.BLACK,
  };
};

const wpmProp = {
  x: 300,
  y: 100,
  font: 24,
  color: r.BLACK,
};
const accuracyProp = {
  x: 700,
  y: 100,
  font: 24,
  color: r.BLACK,
};

const blinkProp = {
  x: 15,
  y: 148,
  font: 32,
  color: r.BLACK,
};

const intitTypingState = () => {
  return {
    isStart: false,
    isComplete: false,
    frameCounter: 0,
  };
};

const initWordState = () => {
  return {
    inputText: [],
    inputWord: "",
  };
};

module.exports = {
  sentence,
  textBox,
  userInput,
  screen,
  wpmProp,
  accuracyProp,
  blinkProp,
  initWordState,
  intitTypingState,
};
