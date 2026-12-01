'use client';
import {useState} from 'react';
import type {Tool} from '../lib/site';
import {calculate} from '../lib/formulas.mjs';
export default function Calculator({tool}:{tool:Tool}){
 const defaults=tool.fields.map(f=>String(f.value));const [values,setValues]=useState(defaults);const result=calculate(tool,values);const [span,border]=values.map(Number);
 return <section className="work" aria-label="Calculator"><div className="fields">{tool.fields.map((f,i)=><label key={f.label}>{f.label}<input type="number" min="0" step={f.whole?'1':'any'} max={f.max} value={values[i]} onChange={e=>setValues(values.map((v,j)=>j===i?e.target.value:v))}/></label>)}</div><p className="result" aria-live="polite">{result===null?'Check the dimensions and counts. All values must be positive and the layout must fit.':new Intl.NumberFormat('en-US',{maximumFractionDigits:3}).format(result)+' '+tool.unit}</p>{result!==null && tool.slug==='hallway-runner-rug-size-calculator' && <svg viewBox="0 0 400 110" role="img" aria-label="Runner centered between two equal floor borders"><rect width="400" height="110" fill="#e3d2ad"/><rect x={400*border/span} width={400*result/span} height="110" fill="#476a5f"/></svg>}<button type="button" onClick={()=>setValues(defaults)}>Reset measurements</button><button type="button" onClick={()=>window.print()}>Print result</button></section>
}
