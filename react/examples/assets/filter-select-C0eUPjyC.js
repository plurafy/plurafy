import{$ as e,S as t,Z as n,t as r}from"./jsx-runtime-Dobw7jNN.js";import{t as i}from"./withContainer-zPmgPzAk.js";var a=e(n(),1),o=r(),s=({options:e=[],multiple:t=!1})=>{let n=(0,a.useId)(),[r,i]=(0,a.useState)(!1),[s,c]=(0,a.useState)([]),[l,u]=(0,a.useState)(``),d=(e,n)=>{c(t?e=>e.includes(n)?e.filter(e=>e!==n):[...e,n]:[n]),!e.metaKey&&!e.ctrlKey&&i(!1)},f=e.filter(e=>e.label.toLowerCase().includes(l.toLowerCase()));return(0,a.useEffect)(()=>{let e=e=>{e.target.closest(`#${n}`)||i(!1)};return document.addEventListener(`click`,e),()=>{document.removeEventListener(`click`,e)}},[]),(0,o.jsxs)(`div`,{id:n,className:`select-container`,children:[(0,o.jsxs)(`label`,{htmlFor:`filter-${n}`,className:`select-label`,children:[t?`Multiple`:`Single`,` Select`]}),(0,o.jsx)(`input`,{id:`filter-${n}`,type:`text`,className:`select-filter`,placeholder:`Filter options...`,onFocus:()=>i(!0),value:l,onChange:e=>u(e.target.value),onKeyDown:e=>{e.key===`Escape`&&i(!1)}}),(0,o.jsx)(`div`,{className:`selected-options`,children:s.map(t=>{let n=e.find(e=>e.id===t);return n?(0,o.jsx)(`span`,{className:`selected-option`,children:n.label},t):null})}),r&&(0,o.jsx)(`ul`,{className:`select-options`,children:f.map(e=>(0,o.jsx)(`li`,{className:`select-option ${s.includes(e.id)?`selected`:``}`,onClick:t=>d(t,e.id),children:e.label},e.id))})]})},c=[{id:`apple`,label:`Apple`},{id:`banana`,label:`Banana`},{id:`blueberry`,label:`Blueberry`},{id:`cherry`,label:`Cherry`},{id:`grapes`,label:`Grapes`},{id:`mango`,label:`Mango`},{id:`orange`,label:`Orange`},{id:`pineapple`,label:`Pineapple`},{id:`strawberry`,label:`Strawberry`},{id:`watermelon`,label:`Watermelon`},{id:`kiwi`,label:`Kiwi`},{id:`peach`,label:`Peach`},{id:`plum`,label:`Plum`},{id:`pear`,label:`Pear`}],l=`import { useEffect, useState, useId } from "react";
import "./FilterSelect.css";

export const FilterSelect = ({
  options = [],
  multiple = false,
}: {
  options: ReadonlyArray<{ id: string; label: string }>;
  multiple?: boolean;
}) => {
  const id = useId();
  const [showList, setShowList] = useState(false);
  const [selectedOptions, setSelectedOptions] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleClick = (
    e: React.MouseEvent<HTMLLIElement>,
    optionId: string,
  ) => {
    if (multiple) {
      setSelectedOptions((prev) =>
        prev.includes(optionId)
          ? prev.filter((id) => id !== optionId)
          : [...prev, optionId],
      );
    } else {
      setSelectedOptions([optionId]);
    }

    if (!e.metaKey && !e.ctrlKey) {
      setShowList(false);
    }
  };

  const filteredOptions = options.filter((option) =>
    option.label.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest(\`#\${id}\`)) {
        setShowList(false);
      }
    };
    document.addEventListener("click", handleDocumentClick);
    return () => {
      document.removeEventListener("click", handleDocumentClick);
    };
  }, []);

  return (
    <div id={id} className="select-container">
      <label htmlFor={\`filter-\${id}\`} className="select-label">
        {multiple ? "Multiple" : "Single"} Select
      </label>
      <input
        id={\`filter-\${id}\`}
        type="text"
        className="select-filter"
        placeholder="Filter options..."
        onFocus={() => setShowList(true)}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Escape") {
            setShowList(false);
          }
        }}
      />
      <div className="selected-options">
        {selectedOptions.map((id) => {
          const option = options.find((opt) => opt.id === id);
          return option ? (
            <span key={id} className="selected-option">
              {option.label}
            </span>
          ) : null;
        })}
      </div>
      {showList && (
        <ul className="select-options">
          {filteredOptions.map((option) => (
            <li
              key={option.id}
              className={\`select-option \${selectedOptions.includes(option.id) ? "selected" : ""}\`}
              onClick={(e) => handleClick(e, option.id)}
            >
              {option.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
`,u=`.select-container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    position: relative;
}

.select-label {
    font-weight: bold;
    color: #333;
}

.select-filter {
    width: 100%;
    padding: 4px 8px;
    border: 1px solid #ccc;
    border-radius: 4px;
}

.select-options {
    list-style: none;
    margin: 0;
    padding: 0;
    border: 1px solid #ccc;
    border-radius: 4px;
    max-height: 200px;
    overflow-y: auto;
    position: absolute;
    z-index: 10;
    top: 65px;
    background-color: #fff;
}

.select-option {
    padding: 4px 8px;
    cursor: pointer;
}

.select-option.selected, .select-option:hover {
    background-color: #d0d0d0;
}

.selected-options {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
}

.selected-option {
    background-color: #e0e0e0;
    padding: 2px 6px;
    border-radius: 4px;
}`,d=`React Filter Select`;function f({}){return[{title:d},{name:`description`,content:`React Filter Select Example`}]}var p={title:d},m=i(()=>(0,o.jsxs)(`div`,{children:[(0,o.jsx)(s,{options:c}),(0,o.jsx)(`br`,{}),(0,o.jsx)(`br`,{}),(0,o.jsx)(s,{options:c,multiple:!0})]}),[{name:`FilterSelect.tsx`,code:l,language:`tsx`},{name:`FilterSelect.css`,code:u,language:`css`}]),h=t(m);export{h as default,p as handle,f as meta};