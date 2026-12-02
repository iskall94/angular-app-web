// Data access layer. Components never call HttpClient directly.
// To switch to your .NET API later, only this file changes.
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { User, UsersResponse } from './user.model';

@Injectable({ providedIn: 'root' }) // singleton, like AddSingleton in .NET
export class UserService {
  private http = inject(HttpClient);

  getUsers(): Observable<User[]> {
    return this.http
      .get<UsersResponse>('https://dummyjson.com/users?limit=10')
      .pipe(map((res) => res.users)); // unwrap the { users: [...] } envelope
  }
}
