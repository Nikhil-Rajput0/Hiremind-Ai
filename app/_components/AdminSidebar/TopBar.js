import Image from "next/image";
import React from "react";
import logo from "@/public/logo.png";

function TopBar() {
  return (
    <div className="border-b border-gray-700 py-2">
      <Image
        alt="HireMind Ai logo"
        src={logo}
        width={130}
        height={130}
        loading="lazy"
      />
    </div>
  );
}

export default TopBar;
