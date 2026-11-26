import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(
    private http:HttpClient
  ) { }

  //Add User 
  public addUser(user:any){
    return this.http.post(`${baseUrl}/user/`,user);
  }

  public uploadProfileImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.post<{ url: string }>(`${baseUrl}/user/profile-image`, formData);
  }

  public changeProfileImage(file: File) {
    const formData = new FormData();
    formData.append('image', file);
    return this.http.put<{ profile: string }>(`${baseUrl}/user/profile-image`, formData);
  }

  public getUsers(){
    return this.http.get(`${baseUrl}/user/getAllUser`)
  }

  public deleteUser(userId:any){
    return this.http.delete(`${baseUrl}/user/`+userId)
  }
  public verifyUser(){
    return this.http.get(`${baseUrl}/api/verify-email`)
  }
}
