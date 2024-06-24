import { User } from "./user";
export class Login {
    Id!:number;
    email!:string;
    password!:string;
    user:User=new User();
}
