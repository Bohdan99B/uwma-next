const LEAF_COUNT = 14;
const LEAF_HUES = [145, 150, 160, 235];

const leaves = Array.from({ length: LEAF_COUNT }, (_, i) => {
  const hue = LEAF_HUES[i % LEAF_HUES.length];
  const size = 10 + (i % 4) * 5;

  return {
    left: `${(i * 7.3 + 4) % 100}vw`,
    size: `${size}px`,
    fall: `eco-fall ${14 + (i % 6) * 3}s linear ${-(i * 2.4)}s infinite`,
    sway: `eco-sway ${8 + (i % 5) * 2}s ease-in-out ${-(i * 2.4)}s infinite`,
    color: `oklch(0.62 0.13 ${hue} / ${hue > 200 ? 0.32 : 0.42})`,
  };
});

export function EcoBackground() {
  return (
    <div className="eco-bg" aria-hidden="true">
      <div className="eco-blob eco-blob--1" />
      <div className="eco-blob eco-blob--2" />
      <div className="eco-blob eco-blob--3" />
      <div className="eco-dots" />
      <div className="eco-leaves">
        {leaves.map((leaf, i) => (
          <div
            key={i}
            className="eco-leaf-holder"
            style={{ left: leaf.left, animation: leaf.fall }}
          >
            <div
              className="eco-leaf"
              style={{
                width: leaf.size,
                height: leaf.size,
                background: leaf.color,
                animation: leaf.sway,
              }}
            />
          </div>
        ))}
      </div>
      <div className="eco-veil" />
    </div>
  );
}
