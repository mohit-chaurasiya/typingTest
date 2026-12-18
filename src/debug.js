const r = require("raylib");

const drawDebugInfo = (gameState) => {
  const { mismatch, sentenceIndex } = gameState.sentenceState;

  r.DrawText(`Mismatch : ${mismatch}`, 10, 300, 20, r.RED);
  r.DrawText(`Index of sentence : ${sentenceIndex}`, 400, 300, 20, r.RED);
};

module.exports = {
  drawDebugInfo,
};
