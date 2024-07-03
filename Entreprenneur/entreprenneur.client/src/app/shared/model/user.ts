import { Login } from "./login";
import { Role } from "./role";
export class User {
    Id!:number;
    nom!:string;
    prenom!:string;
    telephone!:number;
    email!:string;
    ville!:string;
    pays!:string;
    login:Login=new Login();
    emailConfirmation!:boolean;
    role:Role[]=[];
}