import { useAppSelector, useAppDispatch } from "../redux/hooks";
import { increment, decrement } from "../redux/slices/counter";
import "./App.css";

function App() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();

  return (
    <div>
      <h1>Count is {count}</h1>
      <button onClick={() => dispatch(decrement())}>-</button>
      <button onClick={() => dispatch(increment())}>+</button>
      this one is nabin karkee
    </div>
  );
}

export default App;
