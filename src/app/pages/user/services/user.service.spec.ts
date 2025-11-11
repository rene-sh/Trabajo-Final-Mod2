import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { UserService } from './user.service';
import { User } from '../interfaces/user.interface';
import { Role } from '../interfaces/user.interface';
import { Type } from '../interfaces/user.interface';

describe('UserService', () => {
    let service: UserService;
    let httpMock: HttpTestingController;

    const mockUser: User = {
        id: '1',
        firstname: 'John',
        lastname: 'Doe',
        username: 'johndoe',
        password: '123456',
        role: Role.USER,
        type: Type.INTERNAL
    };

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [UserService]
        });

        service = TestBed.inject(UserService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify();
    });

    // Test para probar funcion getUsers()
    it('should retrieve all users', () => {
        const mockUsers: User[] = [mockUser, { ...mockUser, id: '2', username: 'janedoe' }];

        service.getUsers().subscribe(users => {
            expect(users.length).toBe(2);
            expect(users).toEqual(mockUsers);
        });

        const req = httpMock.expectOne(service.url2);
        expect(req.request.method).toBe('GET');
        req.flush(mockUsers);
    });

    // Test para probar funcion getUserById()
    it('should retrieve a user by id', () => {
        service.getUserById('1').subscribe(user => {
            expect(user).toEqual(mockUser);
        });

        const req = httpMock.expectOne(`${service.url2}/1`);
        expect(req.request.method).toBe('GET');
        req.flush(mockUser);
    });

    // Test para probar funcion createUser()
    it('should create a new user', () => {
        const newUser: User = { ...mockUser, id: '2', username: 'newuser' };

        service.createUser(newUser).subscribe(user => {
            expect(user).toEqual(newUser);
        });

        const req = httpMock.expectOne(service.url2);
        expect(req.request.method).toBe('POST');
        expect(req.request.body).toEqual(newUser);
        req.flush(newUser);
    });

    // Test para revisar updateUser()
    it('should update an existing user', () => {
        const updatedUser: User = { ...mockUser, firstname: 'Updated' };

        service.updateUser('1', updatedUser).subscribe(user => {
            expect(user.firstname).toBe('Updated');
        });

        const req = httpMock.expectOne(`${service.url2}/1`);
        expect(req.request.method).toBe('PUT');
        expect(req.request.body).toEqual(updatedUser);
        req.flush(updatedUser);
    });

    // Test para probar funcion deleteUser()
    it('should delete a user by id', () => {
        service.deleteUser('1').subscribe(response => {
            expect(response === null || JSON.stringify(response) === '{}').toBeTrue();
        });

        const req = httpMock.expectOne(`${service.url2}/1`);
        expect(req.request.method).toBe('DELETE');
        req.flush({});
    });
});
