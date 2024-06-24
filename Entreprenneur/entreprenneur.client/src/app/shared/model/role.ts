import { User } from "./user";
export class Role {
    Id!:number;
    typeCompte!:string;
    user:User=new User();
}