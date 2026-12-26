import{$ as e,S as t,Z as n,t as r}from"./jsx-runtime-Dobw7jNN.js";import{t as i}from"./withContainer-zPmgPzAk.js";var a=e(n(),1),o=r(),s={count:0},c=(e,t)=>{switch(t.type){case`increment`:return{count:e.count+1};case`decrement`:return{count:e.count-1};default:return e}},l=()=>{let[e,t]=(0,a.useReducer)(c,s);return(0,o.jsxs)(`div`,{className:`container`,children:[(0,o.jsx)(`p`,{className:`count`,children:(0,o.jsx)(`strong`,{children:e.count})}),(0,o.jsxs)(`div`,{className:`buttonContainer`,children:[(0,o.jsx)(`button`,{className:`button`,onClick:()=>t({type:`increment`}),children:`+`}),(0,o.jsx)(`button`,{className:`button`,onClick:()=>t({type:`decrement`}),disabled:e.count===0,children:`-`})]})]})},u=`import { useReducer } from "react";
import "./Counter.css";

const INITIAL_STATE = {
  count: 0,
};

const REDUCER = (
  state: typeof INITIAL_STATE,
  action: { type: "increment" | "decrement" },
) => {
  switch (action.type) {
    case "increment":
      return { count: state.count + 1 };
    case "decrement":
      return { count: state.count - 1 };
    default:
      return state;
  }
};

export const Counter = () => {
  const [state, dispatch] = useReducer(REDUCER, INITIAL_STATE);

  return (
    <div className="container">
      <p className="count">
        <strong>{state.count}</strong>
      </p>
      <div className="buttonContainer">
        <button
          className="button"
          onClick={() => dispatch({ type: "increment" })}
        >
          +
        </button>
        <button
          className="button"
          onClick={() => dispatch({ type: "decrement" })}
          disabled={state.count === 0}
        >
          -
        </button>
      </div>
    </div>
  );
};
`,d=`.container {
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
}`,f=`React Counter`;function p({}){return[{title:f},{name:`description`,content:`React Counter Example`}]}var m={title:f},h=i(l,[{name:`Counter.tsx`,code:u,language:`tsx`},{name:`Counter.css`,code:d,language:`css`}]),g=t(function(){return(0,o.jsx)(h,{})});export{g as default,m as handle,p as meta};