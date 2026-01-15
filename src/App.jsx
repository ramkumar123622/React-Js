import React from "react";
import { Button } from "./components/ui/button";
import { fetchGIF, fetchPhotos, fetchVideos } from "./api/mediaApi";
import SearchBar from "./components/SearchBar";
import Tabs from "./components/Tabs";
import ResultGrid from "./components/ResultGrid";

export default function App() {
  return (
    <div className="space-x-5 p-5">
      <SearchBar />
      <Tabs />
      <ResultGrid />
    </div>
  );
}
