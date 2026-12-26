import{$ as e,S as t,Z as n,t as r}from"./jsx-runtime-Dobw7jNN.js";import{t as i}from"./withContainer-zPmgPzAk.js";var a=e(n(),1),o=r(),s=({title:e,children:t})=>{let[n,r]=(0,a.useState)(!1);return(0,o.jsxs)(`div`,{className:`accordion-item`,children:[(0,o.jsxs)(`h3`,{className:`accordion-title`,onClick:()=>r(!n),children:[(0,o.jsx)(`div`,{children:e}),(0,o.jsx)(`div`,{children:n?`-`:`+`})]}),(0,o.jsx)(`div`,{className:`accordion-content-container`,style:{maxHeight:n?`100px`:`0`},children:(0,o.jsx)(`div`,{className:`accordion-content`,children:t})})]})},c=()=>(0,o.jsxs)(`div`,{className:`accordion-container`,children:[(0,o.jsx)(s,{title:`Item 1`,children:(0,o.jsx)(`p`,{children:`This is the content for item 1.`})}),(0,o.jsx)(s,{title:`Item 2`,children:(0,o.jsx)(`p`,{children:`This is the content for item 2.`})}),(0,o.jsx)(s,{title:`Item 3`,children:(0,o.jsx)(`p`,{children:`This is the content for item 3.`})})]}),l=`import { useState, type ReactNode } from "react";
import "./Accordion.css";

const AccordionItem = ({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) => {
  const [isOpen, setIsOpen] = useState(false);
  return (
    <div className="accordion-item">
      <h3 className="accordion-title" onClick={() => setIsOpen(!isOpen)}>
        <div>{title}</div>
        <div>{isOpen ? "-" : "+"}</div>
      </h3>
      <div
        className="accordion-content-container"
        style={{ maxHeight: isOpen ? "100px" : "0" }}
      >
        <div className="accordion-content">{children}</div>
      </div>
    </div>
  );
};

export const Accordion = () => {
  return (
    <div className="accordion-container">
      <AccordionItem title="Item 1">
        <p>This is the content for item 1.</p>
      </AccordionItem>
      <AccordionItem title="Item 2">
        <p>This is the content for item 2.</p>
      </AccordionItem>
      <AccordionItem title="Item 3">
        <p>This is the content for item 3.</p>
      </AccordionItem>
    </div>
  );
};
`,u=`.accordion-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    width: 100%;
}

.accordion-item {
    border: 1px solid #ccc;
    border-radius: 4px;
    padding: 8px;
}

.accordion-title {
    padding: 4px;
    font-size: 1.25rem;
    margin: 0;
    display: flex;
    justify-content: space-between;
    align-items: center;
    cursor: pointer;
}

.accordion-content-container {
    transition: all 0.3s ease;
    overflow: hidden;
    max-height: 0;
}

.accordion-content {
    padding: 8px 4px;
}`,d=`React Accordion`;function f({}){return[{title:d},{name:`description`,content:`React Accordion Example`}]}var p={title:d},m=i(c,[{name:`Accordion.tsx`,code:l,language:`tsx`},{name:`Accordion.css`,code:u,language:`css`}]),h=t(m);export{h as default,p as handle,f as meta};