import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { User } from '../interfaces/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private httprequest = inject(HttpClient);

  public url2: string = 'http://localhost:3001/users';

  getUsers(): Observable<User[]> {
    return this.httprequest.get<User[]>(this.url2);
  }

  getUserById(id: string): Observable<User> {
    return this.httprequest.get<User>(`${this.url2}/${id}`);
  }

  createUser(user: User): Observable<User> {
    return this.httprequest.post<User>(this.url2, user);
  }

  updateUser(id: string, user: User): Observable<User> {
    return this.httprequest.put<User>(`${this.url2}/${id}`, user);
  }

  deleteUser(id: string): Observable<void> {
    return this.httprequest.delete<void>(`${this.url2}/${id}`);
  }
}