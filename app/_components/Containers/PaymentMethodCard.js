import React from "react";

function PaymentMethodCard() {
  return (
    <div className="bg-[#1e293b] px-4 py-5 rounded-lg flex flex-col h-full gap-8  border border-gray-500">
      <div>
        <p className="text-[12px]">Top Feature Usage</p>
      </div>
      <div className="grid grid-cols-[1fr_1fr_0.25fr] flex-1 items-center h-auto w-auto">
        <div className="h-40 w-40">
          <svg className="h-full w-full -rotate-90">
            <circle
              cx={90}
              cy={70}
              r={55}
              stroke="blue"
              strokeWidth={30}
              fill="none"
              strokeDasharray="117 345"
              strokeDashoffset={0}
            />

            <circle
              cx={90}
              cy={70}
              r={55}
              stroke="orange"
              strokeWidth={30}
              fill="none"
              strokeDasharray="97 345"
              strokeDashoffset={-117}
            />

            <circle
              cx={90}
              cy={70}
              r={55}
              stroke="red"
              strokeWidth={30}
              fill="none"
              strokeDasharray="62 345"
              strokeDashoffset={-214}
            />

            <circle
              cx={90}
              cy={70}
              r={55}
              stroke="cyan"
              strokeWidth={30}
              fill="none"
              strokeDasharray="69 345"
              strokeDashoffset={-276}
            />
          </svg>
        </div>
        <div className="flex flex-col gap-4 text-gray-300">
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-blue-700"></p>
            <p className="text-[10px]">Hr Interview</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-orange-700"></p>
            <p className="text-[10px]">Technical Interview</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-red-700"></p>
            <p className="text-[10px]">Strict Interview</p>
          </div>
          <div className="flex gap-1 items-center">
            <p className="h-2 w-2 rounded-xs bg-cyan-700"></p>
            <p className="text-[10px]">Resume Generator</p>
          </div>
        </div>
        <div className="text-[10px] text-gray-200 flex flex-col items-center gap-4">
          <p>34%</p>
          <p>28%</p>
          <p>18%</p>
          <p>20%</p>
        </div>
      </div>
    </div>
  );
}

export default PaymentMethodCard;
