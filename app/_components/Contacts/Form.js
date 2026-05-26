"use client";
import axios from "axios";
import Image from "next/image";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

function Form() {
  const [inputValue, setInputValue] = useState({
    subject: "",
    message: "",
  });
  const [loading, setLoading] = useState(false);
  const [problemPhoto, setProblemPhoto] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();

      formData.append("subject", inputValue.subject);
      if (problemPhoto) {
        formData.append("problemPhoto", problemPhoto);
      }

      formData.append("message", inputValue.message);

      const res = await axios.post(
        `${process.env.NEXT_PUBLIC_SERVER_UI}api/v1/supports/createSupport`,
        formData,
        {
          withCredentials: true,
          headers: { "Content-Type": "multipart/form-data" },
        },
      );
      toast.success(res.data?.message);
      setInputValue({ subject: "", message: "" });
      setProblemPhoto(null);
    } catch (err) {
      toast.error(err.response?.data?.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setInputValue((prevFormData) => ({ ...prevFormData, [name]: value }));
  };
  return (
    <div className="p-2 md:p-5 rounded-lg backdrop-blur-md bg-white/70 border border-white/20 shadow-2xl">
      <form
        className="flex flex-col gap-3 p-2"
        onSubmit={handleSubmit}
        suppressHydrationWarning={true}
      >
        <div className="flex flex-col gap-1  px-1 py-1 overflow-hidden">
          <label htmlFor="subject" className="text-[#555]">
            Subject
          </label>
          <input
            suppressHydrationWarning={true}
            id="subject"
            value={inputValue.subject}
            onChange={handleChange}
            className="bg-white/50 text-black border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 py-1 px-3 rounded-md"
            type="text"
            name="subject"
            placeholder="Subject.."
            required
          />
        </div>

        <div className="px-1 py-1 flex items-center gap-3">
          <div>
            <input
              type="file"
              accept="image/*"
              hidden
              id="problemPhoto"
              onChange={(e) => setProblemPhoto(e.target.files[0])}
            />
            <label
              htmlFor="problemPhoto"
              className="text-blue-500 border-b border-blue-500 cursor-pointer font-semibold pb-1"
            >
              Upload Image
            </label>
          </div>
          {problemPhoto && (
            <Image
              src={URL.createObjectURL(problemPhoto)}
              alt="Problem preview"
              className="w-5 h-5 object-cover rounded"
              width={20}
              height={20}
            />
          )}
        </div>

        <div className="px-1 overflow-hidden">
          <label htmlFor="message" className="text-[#555]">
            Message
          </label>
          <textarea
            suppressHydrationWarning={true}
            className="bg-white/50 text-[#444] border border-gray-200 focus:outline-none focus:ring-2 focus:ring-green-500 resize-none py-1 px-3 w-full rounded-md "
            id="message"
            name="message"
            value={inputValue.message}
            onChange={handleChange}
            placeholder="Write your message here"
            rows="5"
            required
          ></textarea>
        </div>
        <div className="pt-2">
          <button
            type="submit"
            suppressHydrationWarning={true}
            className={`w-full ${loading ? "bg-gray-200" : "bg-green-600"} ${loading ? "text-black" : "text-white"} font-semibold py-3 rounded-xl ${loading ? "" : "hover:bg-green-700"} transition flex items-center justify-center gap-2 ${loading ? "cursor-not-allowed" : "cursor-pointer"}`}
          >
            {loading ? "Submitting" : "Submit"}
          </button>
        </div>
      </form>
    </div>
  );
}

export default Form;
