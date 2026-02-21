import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class Apiservice {
  http = inject(HttpClient)
  //  serverUrl = "http://localhost:4000"
    serverUrl = "https://chatappbackend-8gnp.onrender.com"

    //register
  registerAPI(reqBody: any) {
    return this.http.post(`${this.serverUrl}/register`, reqBody)
  }

  //login
  loginAPI(reqBody: any) {
    return this.http.post(`${this.serverUrl}/login`, reqBody)
  }

}
