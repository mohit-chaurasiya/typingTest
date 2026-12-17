const r = require("raylib");
const { userInput } = require("./config");

const createTextBox = ({ color, ...dimension }) => {
  return { dim: { ...dimension }, color };
};

const draw = ({ dim, color }) => {
  r.DrawRectangleRec(dim, color);
};

const createChar = (style, char, textPosition, fontSize, color) => {
  return { style, char, textPosition, fontSize, color };
};

const drawCharacter = (inputText) => {
  inputText.forEach((elem) => {
    const { style, char, textPosition, fontSize, color } = elem;
    r.DrawTextEx(style, char, textPosition, fontSize, 0, color);
  });
};

const isValidPartOfSentence = (char, sentence, partIndex) => {
  return sentence.at(partIndex) == char;
};

const updateMismatch = (sentenceProp) => (sentenceProp.mismatch += 1);

const addCharToInput = (style, char, color, inputText, word, sentenceProp) => {
  const { x, y, fontSize } = userInput();

  const textPosition = r.MeasureTextEx(style, word.inputWord, fontSize, 0);
  textPosition.y = y;
  textPosition.x += x;
  const newChar = createChar(style, char, textPosition, fontSize, color);

  inputText.push(newChar);
  word.inputWord += char;
  sentenceProp.sentenceIndex += 1;
};

const handleChar = (style, key, inputText, sentence, sentenceProp, word) => {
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
    addCharToInput(style, char, color, inputText, word, sentenceProp);
  }
};

const updateInput = (style, sentence, inputText, sentenceProp, word) => {
  let key = r.GetCharPressed();

  while (key > 0) {
    handleChar(style, key, inputText, sentence, sentenceProp, word);
    key = r.GetCharPressed();
  }
};

const handleBackspace = (inputText) => {
  inputText.pop();
  return inputText;
};

const update = (style, sentence, inputText, word, sentenceProp) => {
  updateInput(style, sentence, inputText, sentenceProp, word);

  if (r.IsKeyPressed(r.KEY_BACKSPACE) && inputText.length > 0) {
    handleBackspace(inputText);
    word.inputWord = word.inputWord.slice(0, -1);
    sentenceProp.sentenceIndex -= 1;
  }
};

const resetInput = (word) => {
  word.inputText = [];
  word.inputWord = "";
};

module.exports = {
  createTextBox,
  drawCharacter,
  draw,
  update,
  resetInput,
};
