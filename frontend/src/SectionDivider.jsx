// Волна между секциями. Заливка совпадает с фоном следующей секции.
// Кубические Безье, широкие и с небольшой амплитудой.

const WAVES = {
  "to-contacts": {
    edge: "M0,36 C220,30 420,52 700,58 C980,64 1200,42 1440,46 L1440,100 L0,100 Z",
  },
};

export default function SectionDivider({ fill, variant = "to-contacts" }) {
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
