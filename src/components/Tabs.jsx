import React from "react";

import { useDispatch, useSelector } from "react-redux";
import { setActiveTab } from "@/redux/features/searchSlice";
import { Button } from "./ui/button";

export default function Tabs() {
  const tabs = ["photos", "videos", "gif"];
  const dispatch = useDispatch();
  const activeTab = useSelector((state) => state.search.activeTab);
  return (
    <div className="flex gap-5 p-5">
      {tabs.map((item, index) => {
        return (
          <Button
            key={item}
            className={`${
              activeTab == item ? "bg-blue-700" : "bg-gray-400"
            } uppercase rounded cursor-pointer`}
            onClick={() => {
              dispatch(setActiveTab(item));
            }}
          >
            {item}
          </Button>
        );
      })}
    </div>
  );
}
