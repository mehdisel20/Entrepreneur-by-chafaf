import { Invesstissement } from "./invesstissement";
import { Projet } from "./projet";
import { User2 } from "./user2";
export class Invesstisseur extends User2{
    invesstissement:Invesstissement=new Invesstissement();
    projet:Projet[]=[];
}