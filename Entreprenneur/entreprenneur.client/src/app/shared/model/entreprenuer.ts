import { Projet } from "./projet";
import { User2 } from "./user2";
export class Entreprenuer extends User2{
    Experience!:number;
    projet:Projet[]=[];
}