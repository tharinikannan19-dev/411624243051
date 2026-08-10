import { useEffect, useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const[text,setText]=useState("");
  useEffect(()=>{console.log(count)
    return()=>{
      console.log("Unmounting")
    }
  },[count])
  

  function Increment() {
    setCount(count + 1);
  }

  function Decrement() {
    setCount(count - 1);
  }

  function Reset() {
    setCount(0);
  }

  return (
    <>
      <h1>{count}</h1>

      <button onClick={Increment}style={{ backgroundColor: "green", color: "white" }}>Increment</button>
      <button onClick={Decrement}style={{ backgroundColor: "red", color: "white" }}>Decrement</button>
      <button onClick={Reset}style={{ backgroundColor: "blue", color: "white" }}>Reset</button>
      {count>10 && <p>Count is greater than 10</p>}
      <hr />

      <h2>Character Counter</h2>

      <input
        type="text"
        placeholder="Type something..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <p>You typed: {text}</p>
      <p>Character Count: {text.length}</p>
      {text.length<3 && <p>Enter more characters</p>}
    </>
    

  
  );
}

export default Counter;