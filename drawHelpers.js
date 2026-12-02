const r = require("raylib");
const { wpm, accuracy } = require("./geometry");
const { wpmProp, accuracyProp, blinkProp } = require("./config");

const drawAccuracy = function (length, mismatch) {
    const correctAccuracy = Math.floor(accuracy(mismatch, length + 1));
    const { x, y, font, color } = wpmProp;

    r.DrawText(`Accuracy : ${correctAccuracy} %`, x, y, font, color);
};

const drawWPM = function (time, length) {
    const wordPerMinute = wpm(Math.floor(time), length);
    const { x, y, font, color } = accuracyProp;

    r.DrawText(`WPM : ${wordPerMinute}`, x, y, font, color);
};

const drawBlink = function (word, typing, fps) {
    const isBlinking = Math.floor(typing.frameCounter / fps) % 2 === 0;
    const { x, y, font, color } = blinkProp;

    if (!typing.isComplete && !isBlinking) {
        const textWidth = r.MeasureText(word.inputWord, font);
        r.DrawText("|", x + textWidth, y, font, color);
    }
};

module.exports = {
    drawAccuracy,
    drawWPM,
    drawBlink,
};
