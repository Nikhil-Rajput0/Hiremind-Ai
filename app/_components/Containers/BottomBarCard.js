"use client";
import React from "react";

function BottomBarCard({ type, page, setPage, allData, loadingData }) {
  const handlePreviousPage = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
    }
  };

  const handleNextPage = () => {
    if (page < allData?.numTotal / 6) {
      setPage((prev) => prev + 1);
    }
  };

  return (
    <>
      <div>
        <p className="text-[11px] text-gray-400">Showing 1 to 6 of 6 {type}</p>
      </div>
      <div className="flex items-center gap-5">
        <div className="flex gap-3 items-center text-blue-300">
          <button
            disabled={loadingData}
            onClick={handlePreviousPage}
            className={`${loadingData ? "text-gray-300 cursor-not-allowed" : "text-blue-300 cursor-pointer"} `}
          >
            &lt;
          </button>
          <p className="border border-blue-600 bg-transparent px-3 py-1 text-[12px]">
            <span>{page}</span>
          </p>
          <button
            disabled={loadingData}
            onClick={handleNextPage}
            className={`${loadingData ? "text-gray-300 cursor-not-allowed" : "text-blue-300 cursor-pointer"}`}
          >
            &gt;
          </button>
        </div>
        <div className="border border-gray-400 px-3 py-1 text-gray-400">
          <p>{allData?.numTotal >= 6 ? allData?.numTotal / 6 : 1} Page</p>
        </div>
      </div>
    </>
  );
}

export default BottomBarCard;
