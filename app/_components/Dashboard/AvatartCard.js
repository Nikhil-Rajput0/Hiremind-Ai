import React from "react";

function AvatartCard({ items }) {
  return (
    <div
      className={`bg-linear-to-br ${items.gradientFrom} ${items.gradientVia} ${items.gradientTo} p-2 rounded-lg`}
    >
      <div className={`${items.bgColor} p-1 rounded text-black`}>
        {items.icon}
      </div>
    </div>
  );
}

export default AvatartCard;
