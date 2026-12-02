const r = require("raylib");
const { isEqual } = require("./geometry");
const { charProp } = require("./config");

const createTextBox = ({ color, ...dimension }) => {
    return { dim: { ...dimension }, color };
};

const draw = ({ dim, color }) => {
    r.DrawRectangleRec(dim, color);
};

const createChar = (char, x, y, fontSize, color) => {
    return { char, x, y, fontSize, color };
};

const drawCharacter = (inputText) => {
    inputText.forEach((elem) => {
        r.DrawText(elem.char, elem.x, elem.y, elem.fontSize, elem.color);
    });
};

const isCharSame = (char, sentence, sentenceIndex) => {
    return isEqual(char, sentence.at(sentenceIndex));
};

const updateMismatch = (sentenceProp) => (sentenceProp.mismatch += 1);

const addCharToInput = (char, color, inputText, word, sentenceProp) => {
    const { x, y, fontSize } = charProp();
    const textWidth = r.MeasureText(word.inputWord, fontSize);
    const newChar = createChar(char, x + textWidth, y, fontSize, color);

    inputText.push(newChar);
    word.inputWord += char;
    sentenceProp.sentenceIndex += 1;
};

const handleChar = (key, inputText, char, sentence, sentenceProp, word) => {
    const { sentenceIndex } = sentenceProp;
    const isAlphanumeric = key >= 32 && key <= 122;
    const isInputLengthLimit = inputText.length < sentence.length;

    let color = r.BLACK;

    if (!isCharSame(char, sentence, sentenceIndex) && isInputLengthLimit) {
        updateMismatch(sentenceProp);
        color = r.RED;
    }

    if (isAlphanumeric && isInputLengthLimit) {
        addCharToInput(char, color, inputText, word, sentenceProp);
    }
};

const updateInput = (sentence, inputText, sentenceProp, word) => {
    let key = r.GetCharPressed();
    const char = String.fromCharCode(key);

    while (key > 0) {
        handleChar(key, inputText, char, sentence, sentenceProp, word);
        key = r.GetCharPressed();
    }

    return inputText;
};

const handleBackspace = (inputText) => {
    inputText.pop();
    return inputText;
};

const update = (sentence, inputText, word, sentenceProp) => {
    inputText = updateInput(sentence, inputText, sentenceProp, word);

    if (r.IsKeyPressed(r.KEY_BACKSPACE) && inputText.length > 0) {
        inputText = handleBackspace(inputText);
        word.inputWord = word.inputWord.slice(0, -1);
        sentenceProp.sentenceIndex -= 1;
    }

    return inputText;
};

module.exports = {
    createTextBox,
    drawCharacter,
    draw,
    update,
};
