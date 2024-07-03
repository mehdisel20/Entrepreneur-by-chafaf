import { Messages } from "./messages";
import { Projet } from "./projet";
export class Fichier {
    Id!:number;
    type!:string;
    projet:Projet=new Projet();
    message:Messages=new Messages();
}