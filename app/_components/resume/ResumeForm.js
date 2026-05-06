"use client";
import { useEffect, useState, useContext } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import userContext from "@/app/contexts/UserContext";

export default function ResumeForm({ resume, setResume, setScore }) {
  const [step, setStep] = useState(1);
  const [aiLoading, setAiLoading] = useState(false);
  const router = useRouter();
  const { userData } = useContext(userContext);

  useEffect(() => {
    let score = 0;
    if (resume.name) score += 20;
    if (resume.role) score += 20;
    if (resume.summary) score += 20;
    if (resume.skills.length > 2) score += 20;
    if (resume.experience.length > 0) score += 10;
    if (resume.projects.length > 0) score += 10;

    setScore(score);
  }, [resume]);

  const handleAI = async () => {
    if (!resume.name || !resume.role) {
      toast.error("Fill name & role first");
      return;
    }

    setAiLoading(true);
    try {
      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER_UI}api/v1/resume/generate`,
        { resume },
        { withCredentials: true },
      );

      setResume((prev) => ({ ...prev, ...res.data.data }));
      toast.success("AI improved your resume 🚀");
    } catch (err) {
      toast.error("AI failed");
    } finally {
      setAiLoading(false);
    }
  };

  const addExperience = () => {
    setResume((prev) => ({
      ...prev,
      experience: [
        ...prev.experience,
        { company: "", title: "", duration: "" },
      ],
    }));
  };

  const addProject = () => {
    setResume((prev) => ({
      ...prev,
      projects: [...prev.projects, { title: "", description: "" }],
    }));
  };

  return (
    <div className="bg-white/5 backdrop-blur-xl p-6 rounded-xl border border-white/10 space-y-4">
      {step === 1 && (
        <>
          <input
            placeholder="Full Name"
            value={resume.name}
            onChange={(e) => setResume({ ...resume, name: e.target.value })}
            className="w-full p-2 bg-gray-800 rounded"
          />

          <input
            placeholder="Role"
            value={resume.role}
            onChange={(e) => setResume({ ...resume, role: e.target.value })}
            className="w-full p-2 bg-gray-800 rounded"
          />
        </>
      )}

      {step === 2 && (
        <>
          <textarea
            placeholder="Summary"
            value={resume.summary}
            onChange={(e) => setResume({ ...resume, summary: e.target.value })}
            className="w-full p-2 bg-gray-800 rounded"
          />

          <input
            placeholder="Skills (comma separated)"
            onChange={(e) =>
              setResume({
                ...resume,
                skills: e.target.value.split(","),
              })
            }
            className="w-full p-2 bg-gray-800 rounded"
          />

          <button
            onClick={handleAI}
            className="bg-purple-600 px-3 py-2 rounded"
          >
            {aiLoading ? "Generating..." : "🤖 AI Improve"}
          </button>
        </>
      )}

      {step === 3 && (
        <>
          <button
            onClick={addExperience}
            className="bg-green-600 px-3 py-1 rounded"
          >
            + Add Experience
          </button>

          {resume.experience.map((exp, i) => (
            <div key={i} className="space-y-2">
              <input
                placeholder="Company"
                onChange={(e) => {
                  const updated = [...resume.experience];
                  updated[i].company = e.target.value;
                  setResume({ ...resume, experience: updated });
                }}
                className="w-full p-2 bg-gray-800 rounded"
              />
            </div>
          ))}

          <button
            onClick={addProject}
            className="bg-blue-600 px-3 py-1 rounded"
          >
            + Add Project
          </button>
        </>
      )}

      <div className="flex justify-between">
        {step > 1 && <button onClick={() => setStep(step - 1)}>⬅ Back</button>}

        {step < 3 ? (
          <button onClick={() => setStep(step + 1)}>Next ➡</button>
        ) : null}
      </div>
    </div>
  );
}
