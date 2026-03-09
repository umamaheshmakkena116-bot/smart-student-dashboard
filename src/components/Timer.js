import { useState } from "react";

function Timer() {

  const [seconds, setSeconds] = useState(0);

  const startTimer = () => {
    setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  };

  return (
    <div>
      <h3>Study Timer</h3>
      <h1>{seconds} sec</h1>

      <button onClick={startTimer}>Start</button>
    </div>
  );
}

export default Timer;