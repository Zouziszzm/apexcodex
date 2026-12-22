"use client";

import { Server } from "lucide-react";
import { doodleEn, doodleJp } from "@/app/font";

export function CategoryDoodle({
  side,
  text,
  isJp,
  hidden = false,
  isSubItem = false,
}: {
  side: "left" | "right";
  text: string;
  isJp: boolean;
  hidden?: boolean;
  isSubItem?: boolean;
}) {
  const isLeft = side === "left";
  return (
    <span
      aria-hidden="true"
      style={{
        clipPath: hidden
          ? isLeft
            ? "inset(0 0 0 100%)"
            : "inset(0 100% 0 0)"
          : "inset(0 0 0 0)",
      }}
      className={`pointer-events-none hidden xl:inline-flex items-center gap-1.5 whitespace-nowrap select-none text-(--subtext)/70 absolute ${
        isSubItem ? "top-1/2 -translate-y-1/2" : "top-2"
      } transition-[opacity,clip-path] duration-500 ease-out ${
        hidden ? "opacity-0" : "opacity-100"
      } ${
        isLeft
          ? isSubItem
            ? "right-[calc(100%+26px)]"
            : "right-[calc(100%+16px)]"
          : "left-[calc(100%+16px)]"
      }`}
    >
      {isLeft && (
        <span
          className={`leading-none -rotate-[1.5deg] ${
            isJp
              ? `${doodleJp.className} text-[14px]`
              : `${doodleEn.className} text-[20px]`
          }`}
        >
          {text}
        </span>
      )}
      <svg
        width="26"
        height="14"
        viewBox="0 0 32 16"
        fill="none"
        className={`w-[22px] h-auto shrink-0 text-(--subtext)/60 ${
          isLeft ? "scale-x-[-1]" : ""
        }`}
      >
        <path
          d="M30 8 C22 7 12 7.5 3 8"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <path
          d="M9 4 C6.5 6 4.5 7 3 8 C4.5 9 6.5 10 9 12"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!isLeft && (
        <span
          className={`leading-none rotate-[1.5deg] ${
            isJp
              ? `${doodleJp.className} text-[14px]`
              : `${doodleEn.className} text-[20px]`
          }`}
        >
          {text}
        </span>
      )}
    </span>
  );
}

export function isHardwareEgg(name: string) {
  return (
    name.startsWith("MacBook") ||
    name.startsWith("Workstation") ||
    name.startsWith("NAS:") ||
    name.startsWith("Samsung")
  );
}

export function HardwareEggIcon({ name }: { name: string }) {
  if (name.startsWith("MacBook")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3.5 h-3.5 text-(--body)"
        aria-hidden="true"
      >
        <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.96 6.32c.68-.83 1.14-1.98 1.01-3.13-.98.04-2.17.65-2.87 1.48-.63.72-1.18 1.9-1.03 3.02 1.1.09 2.21-.56 2.89-1.37z" />
      </svg>
    );
  }
  if (name.startsWith("Workstation")) {
    return (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-3 h-3 text-sky-400"
        aria-hidden="true"
      >
        <path d="M2 3.5h9v8H2zM12.5 3.5H22v8h-9.5zM2 13h9v7.5H2zM12.5 13H22v7.5h-9.5z" />
      </svg>
    );
  }
  if (name.startsWith("NAS:")) {
    return <Server size={13} className="text-teal-400" />;
  }
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center px-1.5 py-0.5 rounded-full border border-current font-semibold tracking-wider uppercase text-sky-300 text-[9px]"
    >
      Samsung
    </span>
  );
}
