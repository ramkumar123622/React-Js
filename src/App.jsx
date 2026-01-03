import {
  decrement,
  increment,
  incrementByAmount,
} from "./components/counter/counterSlice";
import { Button } from "./components/ui/button";
import { useDispatch, useSelector } from "react-redux";

export default function App() {
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counter.value);
  return (
    <div>
      <h1>{counter}</h1>
      <Button
        onClick={() => {
          dispatch(increment());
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
      <Button
        onClick={() => {
          dispatch(incrementByAmount(10));
        }}
      >
        increase by Amount
      </Button>
    </div>
  );
}
