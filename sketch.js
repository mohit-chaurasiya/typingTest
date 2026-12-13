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
const { wpm, accuracy } = require("./geometry");

const running = () => {
    return !r.WindowShouldClose();
};

const initializeWindow = ({ height, width, title, fps }) => {
    r.SetTraceLogLevel(r.LOG_NONE);
    r.InitWindow(width, height, title);
    r.SetTargetFPS(fps);
};

const setup = () => {
    let data = s.getSentence(d.words);
    const targetText = s.create({
        data,
        font: sentenceProp.fontSize,
        x: sentenceProp.x,
        y: sentenceProp.y,
        color: sentenceProp.color,
    });

    const textBox = input.createTextBox(textBoxProp);

    initializeWindow(screen);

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
            //fixme: name this better

            time: 0,
            wordPerMinute: 0,
            accuracy: 0,
        },

        typing: intitTypingState(),
    };
};

const resetTargetText = (world) => {
    data = s.getSentence(d.words);
    world.targetText = s.create({
        data,
        font: sentenceProp.fontSize,
        x: sentenceProp.x,
        y: sentenceProp.y,
        color: sentenceProp.color,
    });
};

const resetWord = (word) => {
    word.inputText = [];
    word.inputWord = "";
};

const resetResult = (result) => {
    result.time = 0;
    result.wordPerMinute = 0;
    result.accuracy = 0;
};

const resetSentenceState = (sentenceState) => {
    sentenceState.mismatch = 0;
    sentenceState.sentenceIndex = 0;
};

const resetTyping = (typing) => {
    typing.isComplete = false;
    typing.isStart = false;
};

const reset = (world) => {
    const { sentenceState, result, word, typing } = world;

    resetTargetText(world);
    resetWord(word);
    resetResult(result);
    resetSentenceState(sentenceState);
    resetTyping(typing);
};

const refresh = (world) => {
    data = s.getSentence(d.words);
    world.targetText = s.create({
        data,
        font: sentenceProp.fontSize,
        x: sentenceProp.x,
        y: sentenceProp.y,
        color: sentenceProp.color,
    });
};

// i need to add the referesh fucntion inside the update

const update = (world) => {
    const key = r.GetKeyPressed();
    const { targetText, sentenceState, result, screen, word, typing } = world;
    const dataLength = targetText.data.length;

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

    input.update(targetText.data, word.inputText, word, sentenceState);
};

const draw = (world) => {
    const { targetText, textBox, result, typing, word, screen } = world;
    const { accuracy, wordPerMinute } = result;

    r.BeginDrawing();
    r.ClearBackground(r.RAYWHITE);

    input.draw(textBox);
    s.draw(targetText);
    input.drawCharacter(word.inputText);
    r.DrawText(`Time: ${Math.floor(result.time)} sec`, 20, 100, 24, r.BLACK);
    drawBlink(word, typing, screen.fps);

    // if (typing.isComplete) {
    //     drawWPM(wordPerMinute);
    //     drawAccuracy(accuracy);
    // }

    drawWPM(wordPerMinute);
    drawAccuracy(accuracy);

    debug.drawDebug(world);

    r.EndDrawing();
};

const tearDown = () => {
    return r.CloseWindow();
};

module.exports = {
    running,
    setup,
    update,
    draw,
    tearDown,
};
