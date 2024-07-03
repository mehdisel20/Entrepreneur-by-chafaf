import { Notification } from "./notification";
import { Projet } from "./projet";
import { User } from "./user";
import { User2 } from "./user2";
export class SuperAdmin extends User{
    projet:Projet[]=[];
    notification:Notification[]=[];
    user2:User2[]=[];
}