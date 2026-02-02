import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class HttpService {

  constructor(private http: HttpClient) { }

  url = 'http://localhost:8000/auth'

  getUsers(){
    let httpRes = this.http.get(`${this.url}/users`);
    httpRes.subscribe(o => {
      console.log(o)
    })
  }

  signUp(data: any){
    return this.http.post(`${this.url}/signup`, data);
  }

  sendOtp(email: string, name: string){
    return this.http.get(`${this.url}/mail`, {params : {'email' : email, 'name' : name}})    
  }

  login(data: any){
    return this.http.post(`${this.url}/login`, data);
  }
}
