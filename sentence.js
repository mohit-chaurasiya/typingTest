const r = require("raylib");
const { randomNumber } = require("./geometry");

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
    r.DrawText(data, x, y, font, color);
};

module.exports = {
    create,
    draw,
    getSentence,
};
