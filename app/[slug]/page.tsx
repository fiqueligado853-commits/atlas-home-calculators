import {notFound} from 'next/navigation';
import Calculator from '../../components/Calculator';
import Recommendation from '../../components/Recommendation';
import links from '../../data/related.json';
import {tools,policies,categories,metadata} from '../../lib/site';

type Props={params:Promise<{slug:string}>};
const pages:Record<string,string[]>=policies;
export const dynamicParams=false;
export function generateStaticParams(){return [...tools.map(t=>t.slug),...Object.keys(pages)].map(slug=>({slug}))}
export async function generateMetadata({params}:Props){
 const {slug}=await params;const tool=tools.find(t=>t.slug===slug);const page=pages[slug];
 return metadata((tool?.name??page?.[0])+' | Atlas Home Calculators',tool?.description??page?.[1],'/'+slug+'/');
}
export default async function Page({params}:Props){
 const {slug}=await params;const tool=tools.find(t=>t.slug===slug);
 if(!tool){const page=pages[slug];if(!page)notFound();return <><a href="/">Home</a><h1>{page[0]}</h1><p>{page[1]}</p>{slug==='contact'&&<a href="https://github.com/fiqueligado853-commits/atlas-home-calculators/issues">Open the issue tracker</a>}</>}
 const cat=categories.find(c=>c.tools.includes(tool))!;
 const selected=(links as Record<string,string[]>)[slug]??cat.tools.filter(t=>t!==tool).map(t=>t.slug);
 return <>
  <nav aria-label="Breadcrumb"><a href="/">Home</a><span>/</span><a href={'/category/'+cat.slug+'/'}>{cat.name}</a></nav>
  <h1>{tool.name}</h1><p>{tool.description}</p><Calculator tool={tool}/>
  <h2>Worked example</h2><p>{tool.example}</p><h2>Before you use the estimate</h2><p>{tool.limit}</p>
  <h2>{tool.question}</h2><p>{tool.answer}</p><Recommendation slug={slug}/>
  <h2>More planning tools</h2><nav>{tools.filter(t=>selected.includes(t.slug)).map(t=><a href={'/'+t.slug+'/'} key={t.slug}>{t.name}</a>)}<a href={'/category/'+cat.slug+'/'}>{cat.name} measuring guide</a></nav>
  <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'WebApplication',name:tool.name,description:tool.description,applicationCategory:'UtilitiesApplication',operatingSystem:'Any'}).replaceAll('<','\\u003c')}}/>
 </>;
}
