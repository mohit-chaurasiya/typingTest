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

const drawBlink = (word, { frameCounter }, fps) => {
    const isBlinking = Math.floor(frameCounter / fps) % 2 === 0;
    const { x, y, font, color } = blinkProp;

    if (!isBlinking) {
        const textWidth = r.MeasureText(word.inputWord, font);
        r.DrawText("|", x + textWidth, y, font, color);
    }
};

module.exports = {
    drawAccuracy,
    drawWPM,
    drawBlink,
};
