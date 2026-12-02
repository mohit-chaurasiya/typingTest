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
    charProp,
    intitTypingState,
    initWordState,
} = require("./config");

const running = function () {
    return !r.WindowShouldClose();
};

const initializeWindow = function ({ height, width, title, fps }) {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);
};

const setup = function () {
    const data = s.getSentence(d.words);
    const sentence = s.create({
        data,
        font: sentenceProp.fontSize,
        x: sentenceProp.x,
        y: sentenceProp.y,
        color: sentenceProp.color,
    });

    const sentenceLength = sentence.data.length;

    const textBox = input.createTextBox(textBoxProp);

    initializeWindow(screen);

    return {
        screen,
        sentence,
        textBox,
        word: initWordState(),
        sentenceState: {
            mismatch: 0,
            sentenceIndex: 0,
            charX: charProp().x,
            sentenceLength,
        },
        result: {
            time: 0,
            wordPerMinute: 0,
        },

        typing: intitTypingState(),
    };
};

const update = function (world) {
    const key = r.GetKeyPressed();
    const { sentence, sentenceState, result, screen, word, typing } = world;
    typing.isComplete = sentenceState.sentenceLength === word.inputText.length;

    if (typing.isComplete) {
        return false;
    }
    if (key) {
        typing.isStart = true;
    }

    if (typing.isStart) {
        result.time += 1 / screen.fps;
    }

    typing.frameCounter++;

    word.inputText = input.update(
        sentence.data,
        word.inputText,
        word,
        sentenceState,
    );
};

const draw = function (world) {
    const { sentence, textBox, result, typing, sentenceState, word, screen } =
        world;

    const { mismatch, sentenceLength } = sentenceState;
    r.BeginDrawing();
    r.ClearBackground(r.RAYWHITE);

    input.draw(textBox);
    s.draw(sentence);
    input.drawCharacter(word.inputText);
    r.DrawText(`Time: ${Math.floor(result.time)} sec`, 20, 100, 24, r.BLACK);
    drawBlink(word, typing, screen.fps);

    if (typing.isComplete) {
        drawWPM(result.time, sentenceLength);
        drawAccuracy(sentenceLength, mismatch);
    }

    debug.drawDebug(world);

    r.EndDrawing();
};

const tearDown = function () {
    return r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    tearDown,
};
