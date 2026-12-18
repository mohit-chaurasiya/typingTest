const r = require("raylib");
const s = require("./sentence");
const { targetSentences } = require("./data");
const input = require("./input");
const { drawDebugInfo } = require("./debug");
const { drawAccuracy, drawTypingCursor, drawWPM } = require("./drawHelpers");

const { config } = require("./config");

const { calculateAccuracy, calculateWPM } = require("./matrix");

const isWindowRunning = () => {
  return !r.WindowShouldClose();
};

const initializeWindow = ({ height, width, title, fps }) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, title);
  r.SetTargetFPS(fps);
};

const setup = () => {
  const { screen, sentence } = config();
  initializeWindow(screen());

  const FONT_PATH = "/Users/mohitchaurasiya/Library/Fonts/RobotoMono[wght].ttf";
  const fontStyle = r.LoadFont(FONT_PATH);

  const sentenceData = s.getSentence(targetSentences);

  const targetText = s.createTargetText({
    data: sentenceData,
    font: { size: sentence().fontSize, style: fontStyle },
    x: sentence().x,
    y: sentence().y,
    color: sentence().color,
  });

  const textBox = input.createTextBox(config().textBox());

  return {
    screen,
    targetText,
    textBox,
    word: config().createInitialWordState(),
    sentenceState: config().createInitialSentenceState(),
    result: config().createInitialResult(),
    typing: config().createInititalTypingState(),
    fontStyle,
  };
};

const resetResultState = () => {
  return config().createInitialResult();
};

const resetTypingState = () => {
  return config().createInititalTypingState();
};

const reset = (world) => {
  world.sentenceState = s.resetSentenceState();
  world.targetText = s.createRandomTargetText(world.fontStyle);
  world.word = input.resetInput();
  world.result = resetResultState();
  world.typing = resetTypingState();
};

const updateTypingTimer = ({ screen, result }) =>
  result.time + 1 / screen().fps;

const calculateTypingResult = ({ result, sentenceState, dataLength }) => {
  result.wordPerMinute = calculateWPM(result.time, dataLength);
  result.accuracy = calculateAccuracy(sentenceState.mismatch, dataLength);
};

const update = (world) => {
  const { targetText, sentenceState, result, word, screen, typing, fontStyle } =
    world;
  const dataLength = targetText.data.length;
  const key = r.GetKeyPressed();
  typing.isComplete = dataLength === word.inputText.length;

  if (r.IsKeyPressed(r.KEY_ENTER) && r.IsKeyDown(r.KEY_TAB)) {
    s.refreshTypingSession(world);
  }

  if (r.IsKeyPressed(r.KEY_ENTER) && typing.isComplete) {
    reset(world);
  }

  if (typing.isComplete) {
    calculateTypingResult({ result, sentenceState, dataLength });
    typing.isStart = false;
    return;
  }

  if (key) {
    typing.isStart = true;
  }

  if (typing.isStart) {
    result.time = updateTypingTimer({ screen, result });
  }

  updateTypingTimer({ key, screen, typing, result });

  typing.frameCounter++;

  input.updateTypingInput(
    fontStyle,
    targetText.data,
    word.inputText,
    word,
    sentenceState,
  );
};

const draw = (world) => {
  const { targetText, textBox, result, screen, typing, word, fontStyle } =
    world;
  const { accuracy, wordPerMinute } = result;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  input.drawTextBox(textBox);
  s.drawTargetText(targetText);
  input.drawCharacter(word.inputText);
  r.DrawText(`Time: ${Math.floor(result.time)} sec`, 20, 100, 24, r.BLACK);
  drawTypingCursor(fontStyle, word, typing, screen().fps);

  drawWPM(wordPerMinute);
  drawAccuracy(accuracy);

  drawDebugInfo(world);

  r.EndDrawing();
};

const tearDown = (world) => {
  r.UnloadFont(world.targetText.font.style);
  r.CloseWindow();
};

module.exports = {
  isWindowRunning,
  setup,
  update,
  draw,
  tearDown,
};
