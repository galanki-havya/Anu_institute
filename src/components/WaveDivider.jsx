export function WaveDivider({
  fill = "var(--background)",
  flip = false,
  className = "",
  variant = "wave",
}) {
  const paths = {
    wave:
      "M0,64L48,80C96,96,192,128,288,128C384,128,480,96,576,80C672,64,768,64,864,80C960,96,1056,128,1152,128C1248,128,1344,96,1392,80L1440,64L1440,160L0,160Z",
    curve:
      "M0,96L1440,32L1440,160L0,160Z",
    diagonal:
      "M0,160L1440,0L1440,160L0,160Z",
  };

  return (
    <div
      aria-hidden
      className={`w-full overflow-hidden leading-[0] ${
        flip ? "rotate-180" : ""
      } ${className}`}
    >
      <svg
        viewBox="0 0 1440 160"
        preserveAspectRatio="none"
        className="w-full h-[60px] md:h-[100px] block"
      >
        <path d={paths[variant]} fill={fill} />
      </svg>
    </div>
  );
}
