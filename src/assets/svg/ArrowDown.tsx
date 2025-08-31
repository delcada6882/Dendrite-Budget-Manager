import type { SVGProps } from "react";

function ArrowDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      height="24px"
      viewBox="0 -960 960 960"
      width="24px"
      fill="currentColor"
      className="icon arrow-down"
      {...props}
    >
      <path d="M480-360 280-560h400L480-360Z" />
    </svg>
  );
}

export default ArrowDown;
