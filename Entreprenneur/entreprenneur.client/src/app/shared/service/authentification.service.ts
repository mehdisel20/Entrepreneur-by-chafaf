import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.prod';
import { HttpClient } from '@angular/common/http';
import { Inscription } from '../model/inscription';
import { Observable, skip } from 'rxjs';
import { Login } from '../model/login';
import { Token } from '../model/token';
import { ForgotPassword } from '../model/forgot-password';
import { RestPassword } from '../model/rest-password';
@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {
  readonly baseUrl=environment.apiUrl;
  readonly baseUrl2="https://localhost:7069/";
  constructor(private http:HttpClient) { }
  register(registerModel:Inscription):Observable<Response>{
    return this.http.post<Response>(
      this.baseUrl+'authentification/register',
      registerModel,
      {headers:{skip:'true'}}
    );
  }
  registernovalidation(registerModel:Inscription):Observable<Response>{
    return this.http.post<Response>(
      this.baseUrl+'authentification/registernovalidation',
      registerModel,
      {headers:{skip:'true'}}
    );
  }
  registerEntrepreneur(Inscription:Inscription):Observable<Response>{
    return this.http.post<Response>(
      this.baseUrl+'authentification/entrepreneur/register',
      Inscription,
      {headers:{skip:'true'}}
    );
  }
  registerInvesstisseur(Inscription:Inscription):Observable<Response>{
    return this.http.post<Response>(
      this.baseUrl+'authentification/entrepreneur/register',
      Inscription,
      {headers:{skip:'true'}}
    );
  }
  confirmEmail(url:string):Observable<Response>{
    return this.http.get<Response>(this.baseUrl+`authentification${url}`,{
      headers:{skip:'true'}
    });
  }
  login(loginModel:Login):Observable<Token>{
    return this.http.post<Token>(
      this.baseUrl+'authentification/login',
      loginModel,
      {headers:{skip:'true'}}
    );
  }
  login2(loginModel2:Login):Observable<Token>{
    return this.http.post<Token>(
      this.baseUrl2+'Authentificate/login',
      loginModel2,
      {headers:{skip:'true'}}
    );
  }
  forgotPassword(forgetModel:ForgotPassword):Observable<Response>{
    return this.http.post<Response>(
      this.baseUrl+'authentification/forget-password',
      forgetModel,
      {headers:{skip:'true'}}
    );
  }
  resertPassword(resetModel:RestPassword):Observable<Response>{
    return this.http.post<Response>(
      this.baseUrl+'authentification/reset-password',
      resetModel,
      {headers:{skip:'true'}}
    );
  }
}