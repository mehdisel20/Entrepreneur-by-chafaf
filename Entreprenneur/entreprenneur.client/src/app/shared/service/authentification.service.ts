import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.prod';
import { HttpClient } from '@angular/common/http';
import { Inscription } from '../model/inscription';
import { Observable, skip } from 'rxjs';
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
  
}
/**
  registerAdmin(registerModel: RegisterModel): Observable<Response> {
    return this.http.post<Response>(
      this.baseUrl + 'authentification/administrateur/register',
      registerModel,
      {headers: {skip: 'true'}}
    );
  }

  confirmEmail(url: string): Observable<Response> {
    return this.http.get<Response>(this.baseUrl + `authentification${url}`, {
      headers: {skip: 'true'},
    });
  }

  
  
    
  login(loginModel: LoginModel): Observable<TokenModel> {
    return this.http.post<TokenModel>(
      this.baseUrl + 'authentification/login',
      loginModel,
      {headers: {skip: 'true'}}
    );
  }

  
  login2(loginModel2: LoginModel2): Observable<TokenModel> {
    return this.http.post<TokenModel>(
      this.baseUrl2 + 'Authenticate/login',
      loginModel2,
      {headers: {skip: 'true'}}
    );
  }
  
  
  
  
  

  forgetPassword(forgetModel: ForgetPasswordModel): Observable<Response> {
    return this.http.post<Response>(
      this.baseUrl + 'authentification/forget-password',
      forgetModel,
      {headers: {skip: 'true'}}
    );
  }

  resetPassword(resetModel: ResetPasswordModel): Observable<Response> {
    return this.http.post<Response>(
      this.baseUrl + 'authentification/reset-password',
      resetModel,
      {headers: {skip: 'true'}}
    );
  }
 */