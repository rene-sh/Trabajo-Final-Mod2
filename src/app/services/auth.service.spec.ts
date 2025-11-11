import { TestBed, fakeAsync, tick, waitForAsync } from '@angular/core/testing';
import { AuthService } from './auth.service';
import { HttpClient } from '@angular/common/http';
import { of, throwError } from 'rxjs';
import { PLATFORM_ID } from '@angular/core';
import { Role, Type, User } from '../pages/user/interfaces/user.interface';

describe('AuthService', () => {
    let service: AuthService;
    let httpClientSpy: jasmine.SpyObj<HttpClient>;

    const mockUser: User = {
        id: '1',
        firstname: 'John',
        lastname: 'Doe',
        username: 'john',
        password: '123',
        role: Role.ADMIN,
        type: Type.INTERNAL
    };

    beforeEach(() => {
        httpClientSpy = jasmine.createSpyObj('HttpClient', ['get']);

        TestBed.configureTestingModule({
            providers: [
                AuthService,
                { provide: HttpClient, useValue: httpClientSpy },
                { provide: PLATFORM_ID, useValue: 'browser' },
            ],
        });

        service = TestBed.inject(AuthService);
        localStorage.clear();
    });

    afterEach(() => {
        localStorage.clear();
    });

    // Test 1: Creación del servicio
    it('should be created', () => {
        expect(service).toBeTruthy();
    });

    // Test 2: Login exitoso (async seguro)
    it('should login successfully and store user in localStorage', fakeAsync(() => {
        httpClientSpy.get.and.returnValue(of([mockUser]));

        let result: User | undefined;
        service.login('john', '123').subscribe(user => (result = user));
        tick();

        expect(result).toEqual(mockUser);
        expect(localStorage.getItem('currentUser')).toContain('"username":"john"');
    }));

    // Test 3: Login falla (usuario o contraseña incorrecta)
    it('should throw error for invalid credentials', fakeAsync(() => {
        httpClientSpy.get.and.returnValue(of([mockUser]));

        let errorMsg: string | undefined;
        service.login('wrong', 'user').subscribe({
            error: (err) => (errorMsg = err.message),
        });
        tick();

        expect(errorMsg).toBe('Username or password is incorrect');
    }));

    // Test 5: Debe devolver true si es Admin
    it('should return true for isAdmin when user role is ADMIN', () => {
        (service as any).currentUserSubject.next(mockUser);
        expect(service.isAdmin()).toBeTrue();
    });

    // Test 6: Debe devolver true si el tipo es INTERNAL
    it('should return true for isInternal when user type is INTERNAL', () => {
        (service as any).currentUserSubject.next(mockUser);
        expect(service.isInternal()).toBeTrue();
    });

    // ✅ Test 7: Manejo de error HTTP
    it('should handle HTTP error on login', fakeAsync(() => {
        httpClientSpy.get.and.returnValue(throwError(() => new Error('Network Error')));

        let errorMsg: string | undefined;
        service.login('john', '123').subscribe({
            error: (err) => (errorMsg = err.message),
        });
        tick();

        expect(errorMsg).toBe('Network Error');
    }));
});

