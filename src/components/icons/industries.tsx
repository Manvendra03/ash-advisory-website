import type { SVGProps } from "react";

function IndustrySvg(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.3}
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    />
  );
}

export function ManufacturingIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <IndustrySvg {...props}>
      <path d="M3 21V11l5 3.2V11l5 3.2V11l5 3.2V5.5h3V21z" />
      <path d="M18 5.5V4.5c0-1 .8-1.6 1.5-2" />
    </IndustrySvg>
  );
}

export function FinancialServicesIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <IndustrySvg {...props}>
      <path d="M8.5 3.5h7l-1.6 3h-3.8z" />
      <path d="M10.1 6.5C6.5 8.3 4.5 11.6 5 15.3 5.5 19 8.4 20.5 12 20.5s6.5-1.5 7-5.2c.5-3.7-1.5-7-5.1-8.8" />
      <path d="M10 11.5h4M10 13.3h4M11.2 11.5c1.6 0 1.6 1.8 0 1.8H10l3.2 3.2" />
    </IndustrySvg>
  );
}

export function LogisticsIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <IndustrySvg {...props}>
      <path d="M2.5 6h11.5v10.5H2.5z" />
      <path d="M14 9.5h4l3.5 3.5v3.5H14" />
      <circle cx="6.5" cy="17.5" r="1.8" className="fill-white" />
      <circle cx="17.5" cy="17.5" r="1.8" className="fill-white" />
    </IndustrySvg>
  );
}

export function RetailIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <IndustrySvg {...props}>
      <path d="M5 2.5l2.4 15.5h12" />
      <path d="M10 7.5h7v8h-7z" />
      <path d="M12 7.5V4.5h3v3" />
      <circle cx="9" cy="20" r="1.4" />
      <circle cx="18" cy="20" r="1.4" />
    </IndustrySvg>
  );
}

export function ImportExportIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <IndustrySvg {...props}>
      <path d="M3 14h18l-2.5 4.5h-13z" />
      <path d="M7 14v-3.5h10V14" />
      <path d="M10.5 10.5V7.5h3v3" />
      <path d="M2 21c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1" />
    </IndustrySvg>
  );
}

export function HospitalityIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <IndustrySvg {...props}>
      <path d="M3.5 11.5c0-2 1.6-3.5 3.6-3.5s3.6 1.5 3.6 3.5" />
      <path d="M2.5 11.5h12v8h-12z" />
      <path d="M14.5 14h4v5.5" />
      <path d="M16.5 4c-1 1.2 1 2.3 0 3.6M19 3.5c-1 1.2 1 2.3 0 3.6" />
    </IndustrySvg>
  );
}
