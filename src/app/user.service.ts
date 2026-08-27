import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private apiUrl = 'http://localhost:8080/api/users';

  constructor(private http: HttpClient) {
  }
  validatePincode(pincode: string) {
    return this.http.get<any>(
      'https://api.postalpincode.in/pincode/' + pincode
    );
  }
  registerUser(user: any) {
    return this.http.post<any>(this.apiUrl, user);
  }
  getUser(id: number) {
    return this.http.get<any>(this.apiUrl + '/' + id);
  }
}