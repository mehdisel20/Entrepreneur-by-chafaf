import { Injectable, Type } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Token } from '../model/token';
@Injectable({
  providedIn: 'root'
})
export class JwtService {
  jwt!:Token;
  switchBtn:boolean;
  private switchBtnUId=new BehaviorSubject<string>('initial');
  switchBtnUId$=this.switchBtnUId.asObservable();
  updateswitchBtnUId(newValue:string){
    this.switchBtnUId.next(newValue);
  }
  constructor() { 
    const res=localStorage.getItem('auth');
    if(res){
      this.jwt=JSON.parse(res);
    }
    this.switchBtn=true;
  }
  saveToken(tokenModel:Token){
    this.jwt=tokenModel;
    localStorage.setItem('auth',JSON.stringify(tokenModel));
    return true;
  }
  saveToken2(tokenModel:Token){
    this.jwt=tokenModel;
    localStorage.setItem('authentre',JSON.stringify(tokenModel));
    return true;
  }
  isConnected(){
    return this.jwt!=null;
  }
  isAdmin(){
    return this.jwt.isAdmin;
  }
  getToken(){
    if(this.isConnected()){
      return this.jwt.token;
    }
  }
  removeToken() {   
    //this.jwt = null;
    this.switchBtn = true;
    localStorage.removeItem('auth');
  }
  getConnectedUserId(){
    return this.jwt.id;
  }
  parseDate(){
    return Date.parse(this.jwt.validTo.toString());
  }
  parseDate2(){
    return Date.parse(this.jwt.previousLoginDate.toString());
  }
}