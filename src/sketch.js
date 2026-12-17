const r = require("raylib");
const s = require("./sentence");
const d = require("./data");
const input = require("./input");
const debug = require("./debug");
const { drawAccuracy, drawBlink, drawWPM } = require("./drawHelpers");

const {
  sentence: sentenceProp,
  textBox: textBoxProp,
  screen,
  userInput,
  intitTypingState,
  initWordState,
} = require("./config");

const { wpm, accuracy } = require("./matrix");

const running = () => {
  return !r.WindowShouldClose();
};

const initializeWindow = ({ height, width, title, fps }) => {
  r.SetTraceLogLevel(r.LOG_NONE);
  r.InitWindow(width, height, title);
  r.SetTargetFPS(fps);
};

const setup = () => {
  initializeWindow(screen);
  const fontStyle = r.LoadFont(
    "/Users/mohitchaurasiya/Library/Fonts/RobotoMono[wght].ttf",
  );

  let data = s.getSentence(d.words);

  const targetText = s.create({
    data,
    font: { size: sentenceProp.fontSize, style: fontStyle },
    x: sentenceProp.x,
    y: sentenceProp.y,
    color: sentenceProp.color,
  });

  const textBox = input.createTextBox(textBoxProp);

  return {
    screen,
    targetText,
    textBox,
    word: initWordState(),
    sentenceState: {
      mismatch: 0,
      sentenceIndex: 0,
      charX: userInput().x,
    },
    result: {
      time: 0,
      wordPerMinute: 0,
      accuracy: 0,
    },

    typing: intitTypingState(),
    fontStyle,
  };
};

const resetResult = (result) => {
  result.time = 0;
  result.wordPerMinute = 0;
  result.accuracy = 0;
};

const resetTyping = (typing) => {
  typing.isComplete = false;
  typing.isStart = false;
};

const reset = (world) => {
  const { sentenceState, result, word, typing } = world;

  s.resetTargetText(world);
  s.resetSentenceState(sentenceState);
  input.resetInput(word);
  resetResult(result);
  resetTyping(typing);
};

const update = (world) => {
  const { targetText, sentenceState, result, screen, word, typing, fontStyle } =
    world;
  const dataLength = targetText.data.length;

  if (r.IsKeyPressed(r.KEY_ENTER) && r.IsKeyDown(r.KEY_TAB)) {
    s.refresh(world);
  }
  const key = r.GetKeyPressed();
  typing.isComplete = dataLength === word.inputText.length;

  if (r.IsKeyPressed(r.KEY_ENTER) && typing.isComplete) {
    reset(world);
  }

  if (typing.isComplete) {
    result.wordPerMinute = wpm(result.time, dataLength);
    result.accuracy = accuracy(sentenceState.mismatch, dataLength);
    return false;
  }

  if (key) {
    typing.isStart = true;
  }

  if (typing.isStart) {
    result.time += 1 / screen.fps;
  }

  typing.frameCounter++;

  input.update(fontStyle, targetText.data, word.inputText, word, sentenceState);
};

const draw = (world) => {
  const { targetText, textBox, result, typing, word, screen, fontStyle } =
    world;
  const { accuracy, wordPerMinute } = result;

  r.BeginDrawing();
  r.ClearBackground(r.RAYWHITE);

  input.draw(textBox);
  s.draw(targetText);
  input.drawCharacter(word.inputText);
  r.DrawText(`Time: ${Math.floor(result.time)} sec`, 20, 100, 24, r.BLACK);
  drawBlink(fontStyle, word, typing, screen.fps);

  drawWPM(wordPerMinute);
  drawAccuracy(accuracy);

  debug.drawDebug(world);

  r.EndDrawing();
};

const tearDown = (world) => {
  r.UnloadFont(world.targetText.font.style);
  r.CloseWindow();
};

module.exports = {
  running,
  setup,
  update,
  draw,
  tearDown,
};
