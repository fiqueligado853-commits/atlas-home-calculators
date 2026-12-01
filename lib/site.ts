import inventory from '../data/inventory.json';
import tools from '../data/tools.json';
import policies from '../data/policies.json';
export { tools, policies };
export type Tool = (typeof tools)[number];
export const categories = Object.entries(inventory).map(([name, slugs]) => ({name, slug: name.toLowerCase().replaceAll(' ', '-'), tools: tools.filter(tool => slugs.includes(tool.slug))})).filter(category => category.tools.length);
export const origin = process.env.SITE_URL ? new URL(process.env.SITE_URL).origin : undefined;
export const paths = ['', ...Object.keys(policies), ...tools.map(t=>t.slug), ...categories.map(c=>'category/'+c.slug)];
export function metadata(title:string, description:string, path:string) { const url = origin && new URL(path,origin).href;return {title,description,alternates:url?{canonical:url}:undefined,openGraph:{title,description,url:url||undefined,type:'website' as const}}; }
export const affiliate = {tag:'canibringthis-20',enabled:false};
