import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "./Slices/ReduxCounterSlice";

const ReduxCounter = () => {
  const value = useSelector((state) => state.ReduxCounter.count);
  const action = useSelector((state) => state.ReduxCounter.performedAction);
  const dispatch = useDispatch();
  function Increment() {
    dispatch(increment("increamented"));
  }
  function Decrement() {
    dispatch(decrement("decremented"));
  }
  function Reset() {
    dispatch(reset("reseted"));
  }
  return (
    <>
      <h1>Redux counter component</h1>
      <h1
        style={{
          FontSize: "100px",
          textAlign: "center",

        }}
      >
        {value}
      </h1>

      <h3 style={{ textAlign: "center" }}>last performed action: {action}</h3>

      <div style={{ display: "flex", justifyContent: "center", gap: "20px",}}>
        <button className="one" onClick={Increment} style={{backgroundColor: "black",color: "white",
            border:" 2px solid red", height:"50px",cursor:"pointer", width: "250px", fontSize:"40px", fontFamily:"cursive",textAlign:"center" }}>increment</button>
        <button className="one" onClick={Reset} style={{backgroundColor: "black",color: "white",
            border:" 2px solid red", height:"50px", width: "250px", fontSize:"40px", fontFamily:"cursive"}} >reset</button>
        <button className="one" onClick={Decrement} style={{backgroundColor: "black",
            color: "white",
            border:" 2px solid red", height:"50px", width: "250px", fontSize:"40px", fontFamily:"cursive"}}>decrement</button>
      </div>
    </>
  );
};

export default ReduxCounter;
