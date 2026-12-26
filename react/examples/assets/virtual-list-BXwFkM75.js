import{$ as e,S as t,Z as n,t as r}from"./jsx-runtime-Dobw7jNN.js";import{t as i}from"./withContainer-zPmgPzAk.js";var a=e(n(),1),o=r(),s=({data:e,maxHeight:t=400,itemHeight:n=40})=>{let[r,i]=(0,a.useState)(0),s=(0,a.useRef)(null),c=e.length*n,l=Math.max(0,Math.floor(r/n)-2),u=Math.min(e.length,Math.ceil((r+t)/n)+2),d=e.slice(l,u),f=l*n;return(0,o.jsx)(`div`,{ref:s,onScroll:e=>i(e.currentTarget.scrollTop),style:{maxHeight:`${t}px`,overflowY:`auto`,border:`1px solid #ccc`,width:`100%`},children:(0,o.jsx)(`div`,{style:{height:`${c}px`,width:`100%`},children:(0,o.jsx)(`div`,{style:{transform:`translateY(${f}px)`},children:d.map(e=>(0,o.jsx)(`div`,{style:{height:`${n}px`,padding:`10px`,boxSizing:`border-box`,borderBottom:`1px solid #eee`},children:e.label},e.id))})})})},c=Array.from({length:1e3},(e,t)=>({id:`item-${t+1}`,label:`Item ${t+1}`})),l=`import { useRef, useState } from "react";

export const VirtualList = ({
  data,
  maxHeight = 400,
  itemHeight = 40,
}: {
  data: { id: string; label: string }[];
  maxHeight?: number;
  itemHeight?: number;
}) => {
  const [scrollTop, setScrollTop] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Total height of all items combined (so the scrollbar renders correctly)
  const totalHeight = data.length * itemHeight;

  // 2. Calculate visible window range
  const startIndex = Math.max(0, Math.floor(scrollTop / itemHeight) - 2); // buffer top
  const endIndex = Math.min(
    data.length,
    Math.ceil((scrollTop + maxHeight) / itemHeight) + 2, // buffer bottom
  );

  const visibleItems = data.slice(startIndex, endIndex);
  const offsetY = startIndex * itemHeight;

  return (
    <div
      ref={containerRef}
      onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
      style={{
        maxHeight: \`\${maxHeight}px\`,
        overflowY: "auto",
        border: "1px solid #ccc",
        width: "100%",
      }}
    >
      {/* Spacer div to force correct scrollbar size */}
      <div
        style={{
          height: \`\${totalHeight}px\`,
          width: "100%",
        }}
      >
        {/* Rendered window shifted to the correct scroll offset */}
        <div style={{ transform: \`translateY(\${offsetY}px)\` }}>
          {visibleItems.map((item) => {
            return (
              <div
                key={item.id}
                style={{
                  height: \`\${itemHeight}px\`,
                  padding: "10px",
                  boxSizing: "border-box",
                  borderBottom: "1px solid #eee",
                }}
              >
                {item.label}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
`,u=`React Virtual List`;function d({}){return[{title:u},{name:`description`,content:`React Virtual List Example`}]}var f={title:u},p=i(()=>(0,o.jsx)(s,{data:c}),[{name:`VirtualList.tsx`,code:l,language:`tsx`}]),m=t(function(){return(0,o.jsx)(p,{})});export{m as default,f as handle,d as meta};