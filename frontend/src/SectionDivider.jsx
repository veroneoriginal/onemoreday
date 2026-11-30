// Волна между секциями. Заливка совпадает с фоном следующей секции.
// Кубические Безье, широкие и с небольшой амплитудой.

const WAVES = {
  "to-what": {
    edge: "M0,72 C280,84 520,18 820,14 C1100,10 1280,36 1440,28 L1440,100 L0,100 Z",
  },
  "to-support": {
    edge: "M0,66 C260,74 500,60 760,48 C1020,36 1220,28 1440,36 L1440,100 L0,100 Z",
  },
  "to-contacts": {
    edge: "M0,36 C220,30 420,52 700,58 C980,64 1200,42 1440,46 L1440,100 L0,100 Z",
  },
};

export default function SectionDivider({ fill, variant = "to-what" }) {
  const wave = WAVES[variant];

  return (
    <svg
      className={`section-divider section-divider-${variant}`}
      viewBox="0 0 1440 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path d={wave.edge} fill={fill} />
    </svg>
  );
}
