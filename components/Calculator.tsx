'use client';
import {useState} from 'react';
import type {Tool} from '../lib/site';
import {calculate} from '../lib/formulas.mjs';
import LayoutDiagram from './LayoutDiagram';
export default function Calculator({tool}:{tool:Tool}){
 const defaults=tool.fields.map(f=>String(f.value));const [values,setValues]=useState(defaults);const result=calculate(tool,values);
 return <section className="work" aria-label="Calculator"><div className="fields">{tool.fields.map((f,i)=><label key={f.label}>{f.label}<input type="number" min="0" step={f.whole?'1':'any'} max={f.max} value={values[i]} onChange={e=>setValues(values.map((v,j)=>j===i?e.target.value:v))}/></label>)}</div><p className="result" aria-live="polite">{result===null?'Check the dimensions and counts. All values must be positive and the layout must fit.':new Intl.NumberFormat('en-US',{maximumFractionDigits:3}).format(result)+' '+tool.unit}</p>{result!==null && <LayoutDiagram tool={tool} values={values.map(Number)} result={result}/>}<button type="button" onClick={()=>setValues(defaults)}>Reset measurements</button><button type="button" onClick={()=>window.print()}>Print result</button></section>
}
