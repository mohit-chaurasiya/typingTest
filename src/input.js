const r = require("raylib");
const { config } = require("./config");

const createTextBox = ({ color, ...dimension }) => {
  return { dim: { ...dimension }, color };
};

const drawTextBox = ({ dim, color }) => {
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

const isExpectedCharacter = (char, sentence, sentenceIndex) => {
  return sentence.at(sentenceIndex) === char;
};

const updateMismatch = (sentenceState) => (sentenceState.mismatch += 1);

const addCharToInput = (style, char, color, inputText, word, sentenceState) => {
  const { x, y, fontSize } = config().userInput();

  const textPosition = r.MeasureTextEx(style, word.inputWord, fontSize, 0);
  textPosition.y = y;
  textPosition.x += x;
  const newChar = createChar(style, char, textPosition, fontSize, color);

  inputText.push(newChar);
  word.inputWord += char;
  sentenceState.sentenceIndex += 1;
};

const processTypedChar = (
  style,
  key,
  inputText,
  sentence,
  sentenceState,
  word,
) => {
  const { sentenceIndex } = sentenceState;
  const isValidKey = key >= 32 && key <= 122;
  let color = r.BLACK;
  let char = String.fromCharCode(key);

  if (!isExpectedCharacter(char, sentence, sentenceIndex) && isValidKey) {
    updateMismatch(sentenceState);
    char = sentence.at(sentenceIndex);
    color = r.RED;
  }

  if (isValidKey) {
    addCharToInput(style, char, color, inputText, word, sentenceState);
  }
};

const updateInput = (style, sentence, inputText, sentenceState, word) => {
  let key = r.GetCharPressed();

  while (key > 0) {
    processTypedChar(style, key, inputText, sentence, sentenceState, word);
    key = r.GetCharPressed();
  }
};

const removeLastInputCharacter = (inputText) => {
  inputText.pop();
};

const updateTypingInput = (style, sentence, inputText, word, sentenceState) => {
  updateInput(style, sentence, inputText, sentenceState, word);

  if (r.IsKeyPressed(r.KEY_BACKSPACE) && inputText.length > 0) {
    removeLastInputCharacter(inputText);
    word.inputWord = word.inputWord.slice(0, -1);
    sentenceState.sentenceIndex -= 1;
  }
};

const resetInput = () => {
  return config().createInitialWordState();
};

module.exports = {
  createTextBox,
  drawCharacter,
  drawTextBox,
  updateTypingInput,
  resetInput,
};
