import {notFound} from 'next/navigation';
import {categories,metadata} from '../../../lib/site';
import guides from '../../../data/measurement-guides.json';
type Props={params:Promise<{slug:string}>};export const dynamicParams=false;
export function generateStaticParams(){return categories.map(({slug})=>({slug}))}
export async function generateMetadata({params}:Props){const {slug}=await params;const c=categories.find(c=>c.slug===slug);return metadata(c?.name+' planning tools | Atlas','Explore '+c?.name+' tools, measurements and examples.','/category/'+slug+'/')}
export default async function Category({params}:Props){const {slug}=await params;const c=categories.find(c=>c.slug===slug);if(!c)notFound();const guide=(guides as Record<string,string>)[c.name];return <><a href="/">Home</a><h1>{c.name} planning tools</h1>{c.tools.map(t=><article key={t.slug}><h2><a href={'/'+t.slug+'/'}>{t.name}</a></h2><p>{t.description}</p></article>)}{guide&&<section><h2>Measuring guide</h2><p>{guide}</p></section>}</>}
