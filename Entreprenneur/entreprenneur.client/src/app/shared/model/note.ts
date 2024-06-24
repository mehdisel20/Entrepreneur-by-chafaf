import { User2 } from "./user2";
export class Note {
    Id!:number;
    numberNote!:number;
    description!:string;
    noteResources!:string;
    user1:User2=new User2();
    user2:User2=new User2();
}