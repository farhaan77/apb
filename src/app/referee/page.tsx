import type {Metadata} from 'next';
import Referee from '@/components/platform/referee';
export const metadata:Metadata={title:'APB | Referee Scoring'};
export default function Page(){return <Referee/>;}
