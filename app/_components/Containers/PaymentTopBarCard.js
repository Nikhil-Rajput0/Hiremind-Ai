import React from "react";
import { Download, EyeIcon, FileText } from "lucide-react";
import { BsThreeDots } from "react-icons/bs";
import { paymentData } from "../Temp/PaymentData";
import { PiInvoice } from "react-icons/pi";

function PaymentTopBarCard() {
  return (
    <div className="w-full bg-[#0f172a] rounded-lg overflow-hidden">
      <table className="w-full">
        {/* Header */}
        <thead>
          <tr className="bg-[#1e293b] text-[12px] text-gray-400 uppercase">
            <th className="px-4 py-3 text-left font-medium">ID</th>
            <th className="px-4 py-3 text-left font-medium">User</th>
            <th className="px-4 py-3 text-left font-medium">Plan</th>
            <th className="px-4 py-3 text-left font-medium">Amount</th>
            <th className="px-4 py-3 text-left font-medium">Payment Method</th>
            <th className="px-4 py-3 text-left font-medium">Date</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">Invoice</th>
            <th className="px-4 py-3 text-left font-medium">Action</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {paymentData.map((data, index) => (
            <tr
              key={index}
              className="border-b border-gray-800 hover:bg-[#1e293b]/50 transition-colors"
            >
              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{data.id}</span>
              </td>
              <td className="px-4 py-3 text-[12px] text-gray-300 flex items-center gap-2">
                <div>{data.avatar}</div>
                <div>
                  <p>{data.name}</p>
                  <p className="text-[10px] text-gray-300">{data.email}</p>
                </div>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{data.plan}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{data.amount}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{data.paymentMethod}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{data.createdOn}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300 text-center">
                <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-[11px]">
                  {data.status}
                </span>
              </td>

              <td className="px-4 py-3 text-center">
                <button className="border border-gray-600 p-1.5 rounded hover:border-gray-400 transition-colors text-gray-400 hover:text-white cursor-pointer">
                  <FileText size={12} />
                </button>
              </td>

              <td className="px-4 py-3 text-center">
                <button className="border border-gray-600 p-1.5 rounded hover:border-gray-400 transition-colors text-gray-400 hover:text-white cursor-pointer">
                  <BsThreeDots />
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PaymentTopBarCard;
