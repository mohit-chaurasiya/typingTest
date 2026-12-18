const r = require("raylib");
const { config } = require("./config");

const drawAccuracy = (accuracy) => {
  const { x, y, font, color } = config().accuracyProp();
  r.DrawText(`Accuracy : ${accuracy} %`, x, y, font, color);
};

const drawWPM = (wpm) => {
  const { x, y, font, color } = config().wpmProp();
  r.DrawText(`WPM : ${wpm}`, x, y, font, color);
};

const drawTypingCursor = (fontStyle, typingState, { frameCounter }, fps) => {
  const isCursorVisible = Math.floor((frameCounter * 2) / fps) % 2 === 0;
  const { x, y, font, color } = config().blinkProp();

  if (!isCursorVisible) {
    const blinkPosition = r.MeasureTextEx(
      fontStyle,
      typingState.inputWord,
      font,
      0,
    );
    blinkPosition.x += x;
    blinkPosition.y = y;

    r.DrawTextEx(fontStyle, "|", blinkPosition, font, 0, color);
  }
};

module.exports = {
  drawAccuracy,
  drawWPM,
  drawTypingCursor,
};
