const r = require("raylib");

const drawDebug = (world) => {
    r.DrawText(
        `Mismatch : ${world.sentenceState.mismatch}`,
        10,
        300,
        20,
        r.RED,
    );
    r.DrawText(
        `Index of sentence : ${world.sentenceState.sentenceIndex}`,
        400,
        300,
        20,
        r.RED,
    );
};

module.exports = {
    drawDebug,
};
