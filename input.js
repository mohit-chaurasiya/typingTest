const r = require("raylib");
const { userInput } = require("./config");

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

const isValidPartOfSentence = (char, sentence, partIndex) => {
    return sentence.at(partIndex) == char;
};

const updateMismatch = (sentenceProp) => (sentenceProp.mismatch += 1);

const addCharToInput = (char, color, inputText, word, sentenceProp) => {
    const { x, y, fontSize } = userInput();
    const textWidth = r.MeasureText(word.inputWord, fontSize);
    const newChar = createChar(char, x + textWidth, y, fontSize, color);

    inputText.push(newChar);
    word.inputWord += char;
    sentenceProp.sentenceIndex += 1;
};

const handleChar = (key, inputText, sentence, sentenceProp, word) => {
    const { sentenceIndex } = sentenceProp;
    const isValidKey = key >= 32 && key <= 122;
    let color = r.BLACK;
    let char = String.fromCharCode(key);

    if (!isValidPartOfSentence(char, sentence, sentenceIndex)) {
        updateMismatch(sentenceProp);
        char = sentence.at(sentenceIndex);
        color = r.RED;
    }

    if (isValidKey) {
        addCharToInput(char, color, inputText, word, sentenceProp);
    }
};

const updateInput = (sentence, inputText, sentenceProp, word) => {
    let key = r.GetCharPressed();

    while (key > 0) {
        handleChar(key, inputText, sentence, sentenceProp, word);
        key = r.GetCharPressed();
    }
};

const handleBackspace = (inputText) => {
    inputText.pop();
    return inputText;
};

const update = (sentence, inputText, word, sentenceProp) => {
    updateInput(sentence, inputText, sentenceProp, word);

    if (r.IsKeyPressed(r.KEY_BACKSPACE) && inputText.length > 0) {
        handleBackspace(inputText);
        word.inputWord = word.inputWord.slice(0, -1);
        sentenceProp.sentenceIndex -= 1;
    }
};

module.exports = {
    createTextBox,
    drawCharacter,
    draw,
    update,
};
