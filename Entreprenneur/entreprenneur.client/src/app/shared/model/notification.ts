import { SuperAdmin } from "./super-admin";
export class Notification {
    Id!:number;
    description!:string;
    title!:string;
    superAdmin:SuperAdmin=new SuperAdmin();
}