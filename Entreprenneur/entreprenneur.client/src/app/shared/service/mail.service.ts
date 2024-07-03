import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment.prod';
import { HttpClient } from '@angular/common/http';
@Injectable({
  providedIn: 'root'
})
export class MailService {
  apiUrl=environment.apiUrl+'Message/';
  constructor(private http:HttpClient) { }
  ContactUs(ContactForm:any){
    const formData: any = new FormData();
    formData.append('to', ContactForm.get('to')?.value);
    formData.append('sender', ContactForm.get('sender')?.value);
    formData.append('subject', ContactForm.get('subject')?.value);
    formData.append('content', ContactForm.get('content')?.value);
    formData.append('attachments', null);
    return this.http.post(this.apiUrl + 'Contact', formData);
  }
}