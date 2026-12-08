import type { SVGProps } from "react";

interface LogoMarkProps extends SVGProps<SVGSVGElement> {
  caption: string;
}

/** "AA" monogram placeholder, used until a real logo is supplied. */
export function LogoMark({ caption, viewBox = "0 0 62 62", ...props }: LogoMarkProps) {
  return (
    <svg viewBox={viewBox} aria-hidden="true" {...props}>
      <text
        x="30"
        y="39"
        textAnchor="middle"
        className="fill-heading font-sans text-monogram font-bold"
        letterSpacing="-2"
      >
        A<tspan className="fill-primary">A</tspan>
      </text>
      <rect
        x="38"
        y="16"
        width="22"
        height="4"
        rx="2"
        transform="rotate(-28 49 18)"
        className="fill-accent"
      />
      <text
        x="33"
        y="59"
        textAnchor="middle"
        fontSize="9"
        letterSpacing="4"
        className="fill-primary font-semibold"
      >
        {caption}
      </text>
    </svg>
  );
}
