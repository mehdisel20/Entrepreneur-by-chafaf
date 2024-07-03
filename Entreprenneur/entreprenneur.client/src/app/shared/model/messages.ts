import { Fichier } from "./fichier";
import { User2 } from "./user2";
export class Messages {
    Id!:number;
    description!:string;
    date_envoie:Date=new Date();
    user1:User2=new User2();
    user2:User2=new User2();
    fichier:Fichier[]=[];
}