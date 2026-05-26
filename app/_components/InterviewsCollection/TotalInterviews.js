"use client";
import userContext from "@/app/contexts/UserContext";
import React, { useContext } from "react";

function TotalInterviews({ dataType }) {
  const { allUsers } = useContext(userContext);

  const interviewsType =
    allUsers?.user?.reduce((accumulator, currentUser) => {
      const userData = Array.isArray(currentUser?.interviews)
        ? currentUser.interviews.filter(
            (interview) => interview?.interviewType === dataType,
          ).length
        : 0;

      return accumulator + userData;
    }, 0) ?? 0;
  return interviewsType;
}
export default TotalInterviews;
