import { User2 } from "./user2";
export class Inscription {
    Id!:number;
    nom!:string;
    prenom!:string;
    email!:string;
    telephone!:number;
    ville!:string;
    pays!:string;
    dateNaissance:Date=new Date();
    password!:string;
    confirmePassword!:string;
    user:User2[]=[];
}