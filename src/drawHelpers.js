const r = require("raylib");
const { wpmProp, accuracyProp, blinkProp } = require("./config");

const drawAccuracy = (accuracy) => {
  const { x, y, font, color } = wpmProp;
  r.DrawText(`Accuracy : ${accuracy} %`, x, y, font, color);
};

const drawWPM = (wpm) => {
  const { x, y, font, color } = accuracyProp;
  r.DrawText(`WPM : ${wpm}`, x, y, font, color);
};

const drawBlink = (fontStyle, word, { frameCounter }, fps) => {
  const isBlinking = Math.floor((frameCounter * 2) / fps) % 2 === 0;
  const { x, y, font, color } = blinkProp;

  if (!isBlinking) {
    const blinkPosition = r.MeasureTextEx(fontStyle, word.inputWord, font, 0);
    blinkPosition.x += x;
    blinkPosition.y = y;

    r.DrawTextEx(fontStyle, "|", blinkPosition, font, 0, color);
  }
};

module.exports = {
  drawAccuracy,
  drawWPM,
  drawBlink,
};
