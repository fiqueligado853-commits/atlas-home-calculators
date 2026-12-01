import type {Tool} from '../lib/site';
export default function LayoutDiagram({tool,values,result}:{tool:Tool,values:number[],result:number}){
 const [span,size,count,last]=values;const ink='#335c50',paper='#eee6d4';let shapes:React.ReactNode;let label='';let height=70;
 switch(tool.rule){
 case 'hallway-runner-rug-size-calculator':label='Runner centered between exposed floor borders';shapes=<rect x={size} width={result} height={height} fill={ink}/>;break;
 case 'picture-spacing-calculator':label='Frames with equal end and interior gaps';shapes=Array.from({length:count},(_,i)=><rect key={i} x={result+i*(size+result)} y={10} width={size} height={45} fill={ink}/>);break;
 case 'bar-stool-spacing-calculator':label='Stool widths centered in equal seating bays';shapes=Array.from({length:count},(_,i)=><rect key={i} x={result/2+i*(size+result)} y={18} width={size} height={30} rx={2} fill={ink}/>);break;
 case 'pendant-light-spacing-over-kitchen-island':label='Center marks along the island';shapes=Array.from({length:count},(_,i)=><line key={i} x1={size+result*i} x2={size+result*i} y1={10} y2={60} stroke={ink} strokeWidth={span/160}/>);break;
 case 'will-a-queen-bed-fit-calculator':height=size;label='Scale plan of bed against the head wall';shapes=<rect x={result} width={count} height={last} fill={ink}/>;break;
 default:return null;
 }return <figure><svg viewBox={'0 0 '+span+' '+height} role="img" aria-label={label}><rect width={span} height={height} fill={paper}/>{shapes}</svg><figcaption>{label}</figcaption></figure>
}
