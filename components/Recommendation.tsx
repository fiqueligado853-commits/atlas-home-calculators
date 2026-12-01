import {affiliate} from '../lib/site';
import recommendations from '../data/recommendations.json';
type Link={label:string,url:string};
export default function Recommendation({slug}:{slug:string}){
 const entry=(recommendations as Record<string,Link>)[slug];if(!affiliate.enabled||!entry)return null;
 const url=new URL(entry.url);if(url.protocol!=='https:'||url.hostname!=='www.amazon.com'||url.searchParams.get('tag')!==affiliate.tag)return null;
 return <aside><h2>Related equipment</h2><p>As an Amazon Associate I earn from qualifying purchases.</p><a href={url.href} rel="nofollow sponsored noopener noreferrer">{entry.label}</a></aside>
}
