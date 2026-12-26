import{$ as e,S as t,Z as n,t as r}from"./jsx-runtime-CacZiZ9-.js";import{t as i}from"./withContainer-BWa3otRY.js";var a=e(n(),1),o={id:`1`,label:`Electronics`,children:[{id:`2`,label:`Mobiles`,children:[{id:`3`,label:`iPhone`,children:[]},{id:`4`,label:`Samsung`,children:[]}]},{id:`5`,label:`Laptops`,children:[{id:`6`,label:`MacBook`,children:[]},{id:`7`,label:`Dell`,children:[]}]}]},s=r(),c=({label:e,checked:t,indeterminate:n=!1,onChange:r,...i})=>{let o=(0,a.useRef)(null);return(0,a.useEffect)(()=>{o.current&&(o.current.indeterminate=n)},[n]),(0,s.jsx)(`li`,{children:(0,s.jsxs)(`label`,{children:[(0,s.jsx)(`input`,{ref:o,type:`checkbox`,checked:t,onChange:r,...i}),` `,e]})})},l=e=>!e.children||e.children.length===0?[e.id]:e.children.flatMap(l),u=(e,t)=>{let n=l(e),r=n.every(e=>t[e]);return r?{checked:!0,indeterminate:!1}:{checked:r,indeterminate:n.some(e=>t[e])}},d=(e,t)=>{let n=[];function r(e){if(!e.children||e.children.length===0){t[e.id]&&n.push(e.id);return}let{checked:i}=u(e,t);i&&n.push(e.id),e.children.forEach(r)}return r(e),n};function f(e,t){function n(e){return l(e).every(e=>t[e])}let r=e.children||[];if(r.length===0)return t[e.id]?[e.id]:[];let i=r.flatMap(e=>f(e,t));return n(e)?[e.id]:i}var p=({data:e,selection:t,onToggle:n})=>{let{checked:r,indeterminate:i}=u(e,t);return(0,s.jsxs)(`ul`,{className:`max-w-md space-y-1 ps-5 mt-2 text-body list-none list-inside`,children:[(0,s.jsx)(c,{id:e.id,label:e.label,checked:r,indeterminate:i,onChange:()=>{let t=!r;n(l(e),t)}},e.id),e.children?.map(e=>(0,s.jsx)(p,{data:e,selection:t,onToggle:n},e.id))]})},m=({name:e,children:t,output:n})=>(0,s.jsxs)(`div`,{className:`grid mb-8 bg-neutral-primary-soft border border-default border-zinc-200 rounded-base shadow-xs md:mb-12 md:grid-cols-2`,children:[(0,s.jsxs)(`figure`,{className:`flex flex-col  p-8 text-center border-b border-default border-zinc-200 rounded-t-base md:rounded-t-none md:rounded-ss-base md:border-e`,children:[(0,s.jsx)(`blockquote`,{className:`max-w-2xl mx-auto mb-4 text-body lg:mb-8`,children:(0,s.jsxs)(`h3`,{className:`text-lg font-semibold text-heading`,children:[`Preview: `,e]})}),(0,s.jsx)(`figcaption`,{className:`flex`,children:(0,s.jsx)(`div`,{className:`my-4`,children:t})})]}),(0,s.jsxs)(`figure`,{className:`flex flex-col p-8 text-center border-b border-default border-zinc-200 rounded-t-base md:rounded-t-none md:rounded-ss-base md:border-e`,children:[(0,s.jsx)(`blockquote`,{className:`max-w-2xl mx-auto mb-4 text-body lg:mb-8`,children:(0,s.jsx)(`h3`,{className:`text-lg font-semibold text-heading`,children:`Output`})}),(0,s.jsx)(`figcaption`,{className:`flex`,children:(0,s.jsx)(`div`,{className:`space-y-0.5 text-left rtl:text-right ms-2`,children:(0,s.jsx)(`pre`,{children:n})})})]})]}),h=()=>{let[e,t]=(0,a.useState)({}),n=(0,a.useCallback)((e,n)=>{t(t=>{let r={...t};return e.forEach(e=>{n?r[e]=!0:delete r[e]}),r})},[]),r=(0,a.useMemo)(()=>({allSelectedNodes:d(o,e),selectedParentNodes:f(o,e)}),[e]);return(0,s.jsx)(m,{name:`Tree Component`,output:JSON.stringify(r,null,2),children:(0,s.jsx)(p,{data:o,selection:e,onToggle:n})})},g=`import { useState, useCallback, useMemo } from "react";
import { data } from "~/consts/tree-data";
import { TreeNode } from "~/components/TreeNode";
import { getAllSelectedNodes, getSelectedParentNodes } from "~/utils/tree";
import { Preview } from "~/components/Preview";

export const Tree = () => {
  const [selection, setSelection] = useState<Record<string, boolean>>({});

  const handleToggle = useCallback(
    (leafIds: string[], shouldCheck: boolean) => {
      setSelection((prev) => {
        const next = { ...prev };

        leafIds.forEach((id) => {
          if (shouldCheck) {
            next[id] = true;
          } else {
            delete next[id];
          }
        });
        return next;
      });
    },
    [],
  );

  const output = useMemo(() => {
    return {
      allSelectedNodes: getAllSelectedNodes(data, selection),
      selectedParentNodes: getSelectedParentNodes(data, selection),
    };
  }, [selection]);

  return (
    <Preview name="Tree Component" output={JSON.stringify(output, null, 2)}>
      <TreeNode data={data} selection={selection} onToggle={handleToggle} />
    </Preview>
  );
};
`,_=`React Tree`;function v({}){return[{title:_},{name:`description`,content:`React Tree Example`}]}var y={title:_},b=i(h,[{name:`Tree.tsx`,code:g,language:`tsx`}]),x=t(function(){return(0,s.jsx)(b,{})});export{x as default,y as handle,v as meta};