import {origin} from '../lib/site';
export const dynamic='force-static';
export default function robots(){return origin?{rules:{userAgent:'*',allow:'/'},sitemap:origin+'/sitemap.xml'}:{rules:{userAgent:'*',disallow:'/'}}}
