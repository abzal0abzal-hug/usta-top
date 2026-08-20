import type { LucideIcon } from "lucide-react";

/**
 * Небольшой детерминированный хэш строки → число.
 * Один и тот же topic всегда даёт одну и ту же комбинацию фигур/анимации,
 * но разные topic дают заметно разные композиции (без случайности на клиенте,
 * поэтому нет расхождений между сервером и браузером).
 */
function hash(str: string): number {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (h << 5) - h + str.charCodeAt(i);
    h |= 0;
  }
  return Math.abs(h);
}

type ShapeKind = "circle" | "ring" | "square" | "triangle" | "hex";

const SHAPE_CLIP: Partial<Record<ShapeKind, string>> = {
  triangle: "polygon(50% 0%, 0% 100%, 100% 100%)",
  hex: "polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%)",
};

const ANIM_CLASSES = [
  "animate-float-slow",
  "animate-float-slower",
  "animate-drift-a",
  "animate-drift-b",
  "animate-spin-cw",
  "animate-spin-ccw",
  "animate-sway",
];

const COLOR_CLASSES = [
  "bg-primary/25",
  "bg-accent/20",
  "bg-gold/25",
  "bg-primary/15",
  "bg-accent-light/20",
];

const RING_COLOR_CLASSES = [
  "border-primary/35",
  "border-accent/30",
  "border-gold/40",
];

/** Строит уникальный, но детерминированный набор из 3 плавающих фигур. */
function buildShapes(seed: string) {
  const h = hash(seed);
  const kinds: ShapeKind[] = ["circle", "ring", "square", "triangle", "hex"];

  return [0, 1, 2].map((i) => {
    const n = h + i * 97;
    const kind = kinds[n % kinds.length];
    const size = 20 + ((n >> 2) % 5) * 9; // 20..56
    const top = 8 + ((n >> 4) % 7) * 12; // 8..80 %
    const left = 6 + ((n >> 6) % 8) * 11; // 6..83 %
    const animClass = ANIM_CLASSES[(n >> 8) % ANIM_CLASSES.length];
    const duration = 6 + ((n >> 10) % 9); // 6..14s
    const delay = (n >> 12) % 5; // 0..4s
    const isRing = kind === "ring";
    const colorClass = isRing
      ? RING_COLOR_CLASSES[(n >> 14) % RING_COLOR_CLASSES.length]
      : COLOR_CLASSES[(n >> 14) % COLOR_CLASSES.length];
    const roundedClass = kind === "circle" || kind === "ring" ? "rounded-full" : kind === "square" ? "rounded-md" : "";

    return {
      key: `${kind}-${i}`,
      style: {
        top: `${top}%`,
        left: `${left}%`,
        width: size,
        height: size,
        clipPath: SHAPE_CLIP[kind],
        animationDuration: `${duration}s`,
        animationDelay: `${delay * 0.4}s`,
      } as React.CSSProperties,
      className: `absolute ${roundedClass} ${isRing ? "border-2" : ""} ${colorClass} ${animClass}`,
    };
  });
}

/**
 * Декоративная анимированная заглушка вместо реальной фотографии —
 * фирменный градиент и набор «плавающих» геометрических фигур, уникальный
 * для каждого раздела (форма, цвет, скорость и позиция зависят от topic),
 * с иконкой раздела по центру. Ничего не грузится из сети.
 */
export function HeroArt({
  icon: Icon,
  topic,
  className = "",
}: {
  icon: LucideIcon;
  topic: string;
  className?: string;
}) {
  const shapes = buildShapes(`hero:${topic}`);

  return (
    <div className={`relative overflow-hidden bg-gradient-to-br from-primary/15 via-bg-soft to-accent/10 ${className}`}>
      <div
        className="absolute inset-0 opacity-25"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
          backgroundSize: "20px 20px",
          color: "var(--color-primary)",
        }}
      />

      {shapes.map((s) => (
        <span key={s.key} style={s.style} className={s.className} />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-24 w-24 md:h-32 md:w-32 rounded-3xl bg-surface/90 backdrop-blur border border-line shadow-xl flex items-center justify-center">
          <Icon size={44} strokeWidth={1.5} className="text-primary" />
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink/30 via-transparent to-transparent" />
      <span className="sr-only">{topic}</span>
    </div>
  );
}

/**
 * Плитка для карточек услуг/шагов — вместо повторяющейся фотографии
 * каждая плитка получает собственную, уникальную композицию из плавающих
 * фигур (форма/цвет/скорость зависят от topic), поэтому карточки не
 * выглядят одинаково, и одну заметную иконку раздела.
 */
export function IconTile({
  icon: Icon,
  topic,
  className = "",
  size = 16,
}: {
  icon: LucideIcon;
  topic: string;
  className?: string;
  size?: number;
}) {
  const shapes = buildShapes(`tile:${topic}`);

  return (
    <div className={`group relative overflow-hidden bg-gradient-to-br from-bg-soft to-primary/15 hover-lift ${className}`}>
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: "radial-gradient(currentColor 1.5px, transparent 1.5px)",
          backgroundSize: "16px 16px",
          color: "var(--color-primary)",
        }}
      />

      {shapes.map((s) => (
        <span key={s.key} style={s.style} className={s.className} />
      ))}

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative h-12 w-12 rounded-2xl bg-surface/90 backdrop-blur border border-line shadow-lg flex items-center justify-center transition-transform duration-500 group-hover:scale-110 group-hover:-rotate-3">
          <Icon size={size} strokeWidth={1.7} className="text-primary" />
        </div>
      </div>
      <span className="sr-only">{topic}</span>
    </div>
  );
}
