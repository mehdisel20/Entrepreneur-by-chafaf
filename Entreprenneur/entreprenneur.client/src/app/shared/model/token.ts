export class Token {
    id:string;
    name: string;
    isAdmin: boolean;
    token: string;
    validTo: Date;
    previousLoginDate!: Date;
  constructor(result: Token) {
    this.id=result.id;
    this.name = result.name;
    this.isAdmin = result.isAdmin;
    this.token = result.token;
    this.validTo = result.validTo;
    this.previousLoginDate = result.previousLoginDate;
  }
}