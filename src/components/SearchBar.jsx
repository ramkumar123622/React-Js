import { Input } from "./ui/input";
import { Button } from "./ui/button";
import { useState } from "react";
import { useDispatch } from "react-redux";
import { setQuery } from "@/redux/features/searchSlice";

export default function SearchBar() {
  const [text, setText] = useState("");
  const dispatch = useDispatch();
  const handleSubmit = (e) => {
    e.preventDefault();
    dispatch(setQuery(text));
    setText("");
  };
  return (
    <div>
      <form
        onSubmit={handleSubmit}
        className="flex gap-5 px-10 py-5 bg-gray-800 "
      >
        <Input
          value={text}
          onChange={(e) => {
            setText(e.target.value);
          }}
          required
          className="border-2 text-white px-4 py-2 text-xl rounded "
          type="text"
          placeholder="Search anything"
        />
        <Button className="bg-green-400 cursor-pointer ">Search</Button>
      </form>
    </div>
  );
}
