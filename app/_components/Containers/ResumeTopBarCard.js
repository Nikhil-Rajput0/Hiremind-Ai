"use client";
import React from "react";
import { Download, EyeIcon, UserCircle2 } from "lucide-react";
import { BsThreeDots } from "react-icons/bs";
import Image from "next/image";

function ResumeTopBarCard({ allResumes, loadingData }) {
  const date = (date) => new Date(date).toDateString();

  if (loadingData) {
    return (
      <div className="hidden pt-13 inset-0 md:flex items-center justify-center pb-12 pt-12 gap-2">
        <h1>Loading..</h1>
        <div className="w-10 h-10 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <div className="w-full bg-[#0f172a] rounded-lg overflow-hidden">
      <table className="w-full">
        {/* Header */}
        <thead>
          <tr className="bg-[#1e293b] text-[12px] text-gray-400 uppercase">
            <th className="px-4 py-3 text-left font-medium">Candidate</th>
            <th className="px-4 py-3 text-left font-medium">Job Role</th>
            <th className="px-4 py-3 text-left font-medium">Template</th>
            <th className="px-4 py-3 text-left font-medium">ATS Score</th>
            <th className="px-4 py-3 text-left font-medium">Created On</th>
            <th className="px-4 py-3 text-left font-medium">Downloaded</th>
            <th className="px-4 py-3 text-left font-medium">Status</th>
            <th className="px-4 py-3 text-left font-medium">Action</th>
          </tr>
        </thead>

        {/* Body */}
        <tbody>
          {allResumes?.resumes?.map((resume) => (
            <tr
              key={resume._id}
              className="border-b border-gray-800 hover:bg-[#1e293b]/50 transition-colors"
            >
              <td className="px-4 py-3 text-[12px] text-gray-300 flex items-center gap-2">
                <Image
                  src={resume?.user?.photo || <UserCircle2 />}
                  alt="user profile"
                  width={30}
                  height={30}
                  className="rounded-full"
                />
                <div>
                  <p>{resume?.user?.name}</p>
                  <p className="text-[10px] text-gray-300">
                    {resume?.user?.email}
                  </p>
                </div>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{resume.role}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{resume.template}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300">
                <span>{resume.score}</span>
              </td>

              <td className="px-4 py-3 text-[11px] text-gray-300">
                <span>{date(resume.createdAt)}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300 text-center">
                <span>{resume.downloaded || 0}</span>
              </td>

              <td className="px-4 py-3 text-[12px] text-gray-300 text-center">
                <span className="bg-green-500/20 text-green-400 px-2 py-0.5 rounded-full text-[11px]">
                  {resume.status || "Downloaded"}
                </span>
              </td>

              <td className="px-4 py-3 flex items-center gap-2">
                <button className="border border-gray-600 p-1.5 rounded hover:border-gray-400 transition-colors text-gray-400 hover:text-white cursor-pointer">
                  <EyeIcon size={15} />
                </button>
                <button className="border border-gray-600 p-1.5 rounded hover:border-gray-400 transition-colors text-gray-400 hover:text-white cursor-pointer">
                  <Download size={15} />
                </button>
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

export default ResumeTopBarCard;
