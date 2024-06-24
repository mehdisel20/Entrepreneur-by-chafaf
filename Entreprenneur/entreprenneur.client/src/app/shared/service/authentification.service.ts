import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.prod';
@Injectable({
  providedIn: 'root'
})
export class AuthentificationService {
  readonly baseUrl=environment.apiUrl;
  readonly baseUrl2="";
  constructor() { }
}
/**
 * readonly baseUrl = environment.apiUrl;
  readonly baseUrl2 = "http://localhost:45855/"; 

  constructor(private http: HttpClient) {
  }

  register(registerModel: RegisterModel): Observable<Response> {
    return this.http.post<Response>(
      this.baseUrl + 'authentification/register',
      registerModel,
      {headers: {skip: 'true'}}
    );
  }
  registernovalidation(registerModel: RegisterModel): Observable<Response> {
    return this.http.post<Response>(
      this.baseUrl + 'authentification/registernovalidation',
      registerModel,
      { headers: { skip: 'true' } }
    );
  }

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