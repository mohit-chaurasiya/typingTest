const {
  setup,
  isWindowRunning,
  update,
  draw,
  tearDown,
} = require("./src/sketch");

const loop = (world) => {
  while (isWindowRunning()) {
    update(world);
    draw(world);
  }
};

const main = () => {
  const world = setup();
  loop(world);
  tearDown(world);
};
main();
