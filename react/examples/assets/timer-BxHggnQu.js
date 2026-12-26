import{$ as e,S as t,Z as n,t as r}from"./jsx-runtime-CacZiZ9-.js";import{t as i}from"./withContainer-BWa3otRY.js";var a=e(n(),1),o=r();function s(){let[e,t]=(0,a.useState)(0),[n,r]=(0,a.useState)(!1),i=(0,a.useRef)(null);return(0,a.useEffect)(()=>(n?i.current=setInterval(()=>{t(e=>e+1)},1e3):clearInterval(i.current),()=>clearInterval(i.current)),[n]),(0,o.jsxs)(`div`,{className:`container`,children:[(0,o.jsx)(`h1`,{className:`title`,children:`React Timer`}),(0,o.jsx)(`div`,{className:`timeDisplay`,children:(e=>{let t=Math.floor(e/60),n=e%60;return`${String(t).padStart(2,`0`)}:${String(n).padStart(2,`0`)}`})(e)}),(0,o.jsxs)(`div`,{className:`buttonContainer`,children:[(0,o.jsx)(`button`,{onClick:()=>{r(!n)},className:`button ${n?`pauseBtn`:`startBtn`}`,children:n?`Pause`:`Start`}),(0,o.jsx)(`button`,{onClick:()=>{r(!1),t(0)},className:`button resetBtn`,children:`Reset`})]})]})}var c=`import { useState, useEffect, useRef } from "react";
import "./Timer.css";

export function Timer() {
  const [time, setTime] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      // Set up the interval to increment time every second (1000ms)
      timerRef.current = setInterval(() => {
        setTime((prevTime) => prevTime + 1);
      }, 1000);
    } else {
      // Clear interval when paused
      clearInterval(timerRef.current as NodeJS.Timeout);
    }

    // Cleanup: clear the interval if the component unmounts
    return () => clearInterval(timerRef.current as NodeJS.Timeout);
  }, [isRunning]);

  const handleStartPause = () => {
    setIsRunning(!isRunning);
  };

  const handleReset = () => {
    setIsRunning(false);
    setTime(0);
  };

  // Helper to format raw seconds into MM:SS format
  const formatTime = (totalSeconds: number) => {
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    return \`\${String(minutes).padStart(2, "0")}:\${String(seconds).padStart(2, "0")}\`;
  };

  return (
    <div className="container">
      <h1 className="title">React Timer</h1>
      <div className="timeDisplay">{formatTime(time)}</div>
      <div className="buttonContainer">
        <button
          onClick={handleStartPause}
          className={\`button \${isRunning ? "pauseBtn" : "startBtn"}\`}
        >
          {isRunning ? "Pause" : "Start"}
        </button>
        <button onClick={handleReset} className="button resetBtn">
          Reset
        </button>
      </div>
    </div>
  );
}
`,l=`  .container {
    text-align: center;
    font-family: Arial, sans-serif;
    margin-top: 50px;
  }
  .title { color: #333; }
  .timeDisplay {
    font-size: 4rem;
    font-weight: bold;
    margin: 20px 0;
    font-family: monospace;
  }
  .buttonContainer { display: flex; justify-content: center; gap: 15px; }
  .button {
    padding: 10px 20px;
    font-size: 1rem;
    cursor: pointer;
    border: none;
    border-radius: 5px;
    font-weight: bold;
    color: #fff;
  }
  .startBtn { background-color: #28a745; }
  .pauseBtn { background-color: #ffc107; color: #000; }
  .resetBtn { background-color: #dc3545; }`,u=`React Timer`;function d({}){return[{title:u},{name:`description`,content:`React Timer Example`}]}var f={title:u},p=i(s,[{name:`Timer.tsx`,code:c,language:`tsx`},{name:`Timer.css`,code:l,language:`css`}]),m=t(function(){return(0,o.jsx)(p,{})});export{m as default,f as handle,d as meta};