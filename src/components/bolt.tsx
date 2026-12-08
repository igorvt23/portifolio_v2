import { useId } from "react";

const BOLT = "M36 3 L7 54 H28 L19 93 L58 37 H36 L47 3 Z";

type Props = React.SVGProps<SVGSVGElement> & {
  /** "blue" (default), "white" or "ink" body color */
  tone?: "blue" | "white" | "ink";
  title?: string;
};

/** Cartoon lightning bolt: thick ink outline, chunky 3D side and a glossy highlight. */
export function Bolt({ tone = "blue", title, ...rest }: Props) {
  const id = useId().replace(/:/g, "");
  const body =
    tone === "white" ? ["#ffffff", "#dbeafe"] : tone === "ink" ? ["#1b2330", "#05070b"] : ["#5cc8ff", "#0d80bf"];
  return (
    <svg
      viewBox="0 0 66 100"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={body[0]} />
          <stop offset="1" stopColor={body[1]} />
        </linearGradient>
      </defs>
      {/* 3D side */}
      <path d={BOLT} transform="translate(5 4)" fill="#05070b" stroke="#05070b" strokeWidth="4" strokeLinejoin="round" />
      {/* body */}
      <path d={BOLT} fill={`url(#g${id})`} stroke="#05070b" strokeWidth="4" strokeLinejoin="round" />
      {/* highlight */}
      <path d="M37 9 L15 49 H21 L40 12 Z" fill="#ffffff" opacity={tone === "white" ? 0.5 : 0.75} />
      <path d="M33 58 L27 80 L31 74 Z" fill="#ffffff" opacity="0.55" />
    </svg>
  );
}
