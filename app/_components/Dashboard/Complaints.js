"use client";
import axios from "axios";
import { User } from "lucide-react";
import Image from "next/image";
import { useEffect, useState } from "react";

function Complaints() {
  const [complaints, setComplaints] = useState([]);

  const getSupports = async function () {
    const res = await axios.get(
      `${process.env.NEXT_PUBLIC_SERVER_UI}api/v1/supports/getSupport`,
      { withCredentials: true },
    );
    setComplaints(res?.data?.support);
  };

  useEffect(() => {
    try {
      getSupports();
    } catch (err) {
      console.log(err);
    }
  }, []);
  return (
    <div className="flex flex-col gap-5 ">
      {complaints?.map((complaint) => {
        return (
          <div
            key={complaint._id}
            className="grid grid-cols-[2fr_0.75fr] items-center justify-between"
          >
            <div className="flex items-center gap-2">
              <div className="bg-linear-to-br from-purple-300 via-purple-500 to-purple-400 text-purple-900 rounded-full h-8 w-8 flex items-center justify-center font-semibold">
                <p>
                  {(
                    <Image
                      src={complaint?.user?.photo || null}
                      alt="User Pic"
                      width={32}
                      height={32}
                      loading="eager"
                      className="rounded-full"
                    />
                  ) || <User size={18} className="text-black" />}
                </p>
              </div>
              <div className="flex flex-col">
                <div className="text-[12px] font-bold">
                  <h1>{complaint?.subject?.slice(0, 21)}...</h1>
                </div>
                <div className="flex items-center gap-5">
                  <p className="text-[10px]">
                    {complaint?.user.name?.slice(0, 12)}..
                  </p>
                  <p className="text-[10px]">ID-{complaint?._id.slice(0, 5)}</p>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <p
                className={`${complaint.status == "pending" ? "bg-orange-500/20 text-orange-400" : complaint.status == "resolved" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"} text-[10px] inline px-3 py-1 rounded-lg shadow-xl/50 font-semibold`}
              >
                {complaint.status}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

export default Complaints;
