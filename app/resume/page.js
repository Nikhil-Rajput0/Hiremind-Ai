"use client";
import { useState } from "react";
import ResumeForm from "../_components/resume/ResumeForm";
import ResumePreview from "../_components/resume/ResumePreview";
import ATSScore from "../_components/resume/ATSScore";
import html2pdf from "html2pdf.js";

export default function Page() {
  const [resume, setResume] = useState({
    name: "",
    role: "",
    summary: "",
    skills: [],
    experience: [],
    projects: [],
  });

  const [template, setTemplate] = useState("modern");
  const [score, setScore] = useState(0);

  const downloadPDF = () => {
    const element = document.getElementById("resume");
    html2pdf().from(element).save("resume.pdf");
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white px-6 py-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold bg-linear-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          Resume Builder
        </h1>

        <div className="flex gap-3">
          <button
            onClick={() => setTemplate("modern")}
            className="bg-green-600 px-3 py-1 rounded"
          >
            Modern
          </button>
          <button
            onClick={() => setTemplate("minimal")}
            className="bg-gray-700 px-3 py-1 rounded"
          >
            Minimal
          </button>
          <button
            onClick={downloadPDF}
            className="bg-blue-600 px-3 py-1 rounded"
          >
            📄 Download
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-6">
        <ResumeForm resume={resume} setResume={setResume} setScore={setScore} />

        <div className="space-y-4">
          <ATSScore score={score} />

          <div
            id="resume"
            className="bg-white text-black p-4 rounded-xl shadow-xl max-h-[80vh] overflow-auto"
          >
            <ResumePreview resume={resume} template={template} />
          </div>
        </div>
      </div>
    </div>
  );
}
