import React from "react";
import BottomBarCard from "./BottomBarCard";
import PaymentTopBarCard from "./PaymentTopBarCard";

function PaymentDataContainer() {
  return (
    <>
      <div>
        <PaymentTopBarCard />
      </div>
      <div className="bg-[#1e293b] w-full px-3 py-2 flex justify-between items-center text-[13px] font-semibold">
        <BottomBarCard />
      </div>
    </>
  );
}

export default PaymentDataContainer;
