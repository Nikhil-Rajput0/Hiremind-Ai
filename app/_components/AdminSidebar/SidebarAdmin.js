import React from "react";
import TopBar from "./TopBar";
import MiddleBar from "./MiddleBar";
import BottomBar from "./BottomBar";

function SidebarAdmin() {
  return (
    <div className="flex flex-col">
      <TopBar />
      <MiddleBar />
      <BottomBar />
    </div>
  );
}

export default SidebarAdmin;
