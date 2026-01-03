import {
  decrement,
  increment,
  incrementByAmount,
} from "./components/counter/counterSlice";
import { Button } from "./components/ui/button";
import { useDispatch, useSelector } from "react-redux";
import { Input } from "./components/ui/input";
import { useState } from "react";

export default function App() {
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counter.value);
  const [num, setNum] = useState(10);
  return (
    <div className="grid grid-cols-1 max-w-sm space-y-5">
      <h1 className="text-4xl">{counter}</h1>

      <Button
        onClick={() => {
          dispatch(increment(num));
        }}
      >
        Inctement
      </Button>
      <Button
        onClick={() => {
          dispatch(decrement());
        }}
      >
        Decrement
      </Button>
      <Input
        type="number"
        value={num}
        onChange={(e) => {
          setNum(e.target.value);
        }}
      />
      <Button
        onClick={() => {
          dispatch(incrementByAmount(Number(num)));
        }}
      >
        increase by Amount
      </Button>
    </div>
  );
}
