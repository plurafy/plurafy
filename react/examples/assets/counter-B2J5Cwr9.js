import{$ as e,S as t,Z as n,t as r}from"./jsx-runtime-CacZiZ9-.js";import{t as i}from"./withContainer-BWa3otRY.js";var a=e(n(),1),o=r(),s=()=>{let[e,t]=(0,a.useState)(0);return(0,o.jsxs)(`div`,{className:`container`,children:[(0,o.jsx)(`p`,{className:`count`,children:(0,o.jsx)(`strong`,{children:e})}),(0,o.jsxs)(`div`,{className:`buttonContainer`,children:[(0,o.jsx)(`button`,{className:`button`,onClick:()=>t(e+1),children:`+`}),(0,o.jsx)(`button`,{className:`button`,onClick:()=>t(e-1),disabled:e===0,children:`-`})]})]})},c=`import { useState } from "react";
import "./Counter.css";

export const Counter = () => {
  const [count, setCount] = useState(0);

  return (
    <div className="container">
      <p className="count">
        <strong>{count}</strong>
      </p>
      <div className="buttonContainer">
        <button className="button" onClick={() => setCount(count + 1)}>
          +
        </button>
        <button
          className="button"
          onClick={() => setCount(count - 1)}
          disabled={count === 0}
        >
          -
        </button>
      </div>
    </div>
  );
};
`,l=`.container {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 8px;
}

.count {
    font-size: 5rem;
}

.buttonContainer {
    display: flex;
    gap: 8px;
}

.button {
    padding: 8px 16px;
    font-size: 16px;
    cursor: pointer;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 2rem;
    box-sizing: border-box;
    line-height: 30px;
}

.button:disabled {
    cursor: not-allowed;
    opacity: 0.5;
}`,u=`React Counter`;function d({}){return[{title:u},{name:`description`,content:`React Counter Example`}]}var f={title:u},p=i(s,[{name:`Counter.tsx`,code:c,language:`tsx`},{name:`Counter.css`,code:l,language:`css`}]),m=t(function(){return(0,o.jsx)(p,{})});export{m as default,f as handle,d as meta};