import './globals.css';
import { policies, origin } from '../lib/site';
export const metadata={robots:{index:!!origin,follow:!!origin}};
export default function Layout({children}:{children:React.ReactNode}){return <html lang="en-US"><body><header><a href="/">Atlas Home Calculators</a></header><main>{children}</main><footer>{Object.entries(policies).map(([slug,[name]])=><a key={slug} href={'/'+slug+'/'}>{name}</a>)}</footer></body></html>}
