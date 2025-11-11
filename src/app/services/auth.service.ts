import { Injectable, inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { User, UserResponse, Role } from '../pages/user/interfaces/user.interface';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    private currentUserSubject: BehaviorSubject<User | null>;
    public currentUser: Observable<User | null>;
    private apiUrl = 'http://localhost:3001/users';
    private isBrowser: boolean;

    private http = inject(HttpClient);
    private platformId = inject(PLATFORM_ID);

    constructor() {
        this.isBrowser = isPlatformBrowser(this.platformId);

        let user: User | null = null;
        if (this.isBrowser) {
            const storedUser = localStorage.getItem('currentUser');
            user = storedUser ? JSON.parse(storedUser) : null;
        }

        this.currentUserSubject = new BehaviorSubject<User | null>(user);
        this.currentUser = this.currentUserSubject.asObservable();
    }
    //    this.currentUserSubject = new BehaviorSubject<User | null>(
    //        JSON.parse(localStorage.getItem('currentUser') || 'null')
    //    );
    //    this.currentUser = this.currentUserSubject.asObservable();


    public get currentUserValue(): User | null {
        return this.currentUserSubject.value;
    }

    login(username: string, password: string): Observable<User> {
        return this.http.get<User[]>(this.apiUrl).pipe(
            map(users => {
                const user = users.find(u => u.username === username && u.password === password);
                if (user) {
                    if (this.isBrowser) {
                        localStorage.setItem('currentUser', JSON.stringify(user));
                    }
                    this.currentUserSubject.next(user);
                    return user;
                }
                throw new Error('Username or password is incorrect');
            })
        );
    }

    logout() {
        if (this.isBrowser) {
            localStorage.removeItem('currentUser');
        }
        this.currentUserSubject.next(null);
        window.location.href = '/login';
    }

    isAdmin(): boolean {
        const user = this.currentUserValue;
        return user?.role === 'ADMIN';
    }
    isInternal(): boolean {
        const user = this.currentUserValue;
        return user?.type === 'INTERNAL';
    }
} 
