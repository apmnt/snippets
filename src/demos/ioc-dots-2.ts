import { p5Demo } from "../p5-demo.js";
import { createHelper } from "../helper.js";

export default p5Demo((p) => {
  const cols = 9;
  const rows = 14;
  const circleRadius = 10.5;
  const backgroundOverflow = -1;

  const diameter = circleRadius * 2;
  const designWidth = cols * diameter + backgroundOverflow * 2;
  const designHeight = rows * diameter + backgroundOverflow * 2;

  const circleColor = "#364b30";
  const background = "#31754e";
  const background2 = "#b6cbc2";
  const background3 = "#dcc0a7";
  const background4 = "#3a4d4a";

  const backgrounds = [
    { color: background, end: 0.33 },
    { color: background2, end: 0.5 },
    { color: background3, end: 0.715 },
    { color: background4, end: 1 },
  ].map(({ color, end }, index, entries) => {
    const start = entries[index - 1]?.end ?? 0;
    return {
      color,
      start: start * designHeight,
      end: end * designHeight,
    };
  });

  const helper = createHelper(p);

  const randomRange = 1;

  const makeMatrix = () =>
    Array.from({ length: rows }, (_, row) => {
      return Array.from({ length: cols }, (_, col) => ({
        x:
          backgroundOverflow +
          circleRadius +
          col * diameter +
          p.random(-randomRange / 2, randomRange / 2),
        y:
          backgroundOverflow +
          circleRadius +
          row * diameter +
          p.random(-randomRange / 2, randomRange / 2),
        color: helper.randomColor(circleColor, { spread: 0.5 }),
      }));
    });

  const matrix = makeMatrix();

  p.setup = () => {
    const scale = Math.min(p.width / designWidth, p.height / designHeight);

    p.background("#ffffff");
    p.noStroke();
    p.push();
    p.translate(p.width / 2, p.height / 2);
    p.scale(scale);
    p.translate(-designWidth / 2, -designHeight / 2);

    p.fill(background);
    backgrounds.forEach(({ color, start, end }) => {
      p.fill(color);
      p.rect(0, start, designWidth, end);
    });

    matrix.flat().forEach(({ x, y, color }) => {
      p.fill(color);
      p.circle(x, y, circleRadius * 2);
    });
    p.pop();
  };
});
