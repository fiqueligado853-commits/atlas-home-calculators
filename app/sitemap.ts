import {origin,paths} from '../lib/site';
export const dynamic='force-static';
export default function sitemap(){return origin?paths.map(path=>({url:origin+'/'+(path?path+'/':'')})):[]}
