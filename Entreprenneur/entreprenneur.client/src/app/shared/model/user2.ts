import { Inscription } from "./inscription";
import { Messages } from "./messages";
import { Note } from "./note";
import { User } from "./user";
export class User2 extends User{
    inscription:Inscription=new Inscription();
    note:Note[]=[];
    note2:Note[]=[];
    message:Messages[]=[];
    messages2:Messages[]=[];
}