import Link from "next/link";
import React from "react";
import { BiRightArrow } from "react-icons/bi";

function PreviousPage({ type }) {
  return (
    <div>
      <h1 className="text-[20px] font-semibold">{type}</h1>
      <div className="flex gap-3 items-center text-[12px]">
        <Link href={"/admin"} className="text-blue-500 font-semibold">
          Dashboard
        </Link>
        <span>
          <BiRightArrow />
        </span>
        <p>{type}</p>
      </div>
    </div>
  );
}

export default PreviousPage;
