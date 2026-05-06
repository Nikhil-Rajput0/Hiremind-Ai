"use client";
import { useParams } from "next/navigation";
import React, { useEffect, useState } from "react";
import Image from "next/image";
import logo from "@/public/logo.png";
import Link from "next/link";
import toast from "react-hot-toast";
import axios from "axios";
import TemplateModern from "@/app/_components/resume/TemplateModern";

function Page() {
  const { id } = useParams();
  const [resume, setResume] = useState(null);

  const downloadPDF = async () => {
    const html2pdf = (await import("html2pdf.js")).default;

    const element = document.getElementById("resume");

    html2pdf()
      .set({
        margin: 0,
        filename: "resume.pdf",
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: {
          scale: 2,
          useCORS: true,
          backgroundColor: "#ffffff",
        },
      })
      .from(element)
      .save();
  };

  const getMyResume = async () => {
    try {
      const res = await axios.get(
        `${process.env.NEXT_PUBLIC_SERVER_UI}api/v1/resume/myResume/${id}`,
      );

      setResume(res.data?.resume);
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to fetch resume");
    }
  };

  useEffect(() => {
    getMyResume();
  }, []);

  if (!resume) {
    return (
      <div className="flex justify-center items-start pt-10">
        <div className="w-16 h-16 border-4 border-gray-300 border-t-green-500 rounded-full animate-spin"></div>
      </div>
    );
  }

  return (
    <>
      <header className="w-full py-4 px-6 sm:px-10 bg-gray-950 text-white border-b border-white/10">
        <nav className="flex items-center justify-between">
          <Image alt="Logo" src={logo} height={90} width={90} />

          <div className="flex gap-3">
            <Link
              href="/homepage"
              className="bg-green-500 text-black px-3 py-2 rounded-lg text-sm hover:scale-105 transition"
            >
              Home
            </Link>

            <button
              onClick={downloadPDF}
              className="bg-blue-500 text-black px-4 py-2 rounded-lg text-sm hover:scale-105 transition"
            >
              📄 Download PDF
            </button>
          </div>
        </nav>
      </header>

      <div className="bg-gray-100 py-8 px-4">
        <div
          id="resume"
          className="max-w-4xl mx-auto bg-white p-8 sm:p-10 shadow-xl rounded-lg"
        >
          <TemplateModern resume={resume} />
        </div>
      </div>
    </>
  );
}

export default Page;
