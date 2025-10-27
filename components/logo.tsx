import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

function Logo({ className }: { className?: string }) {
  return (
    <div className={twMerge("", className)}>
      <Image
        src="/logo.png"
        alt="flow cart"
        className="w-full h-full"
        width={1000}
        height={1000}
      />
    </div>
  );
}

export default Logo;
