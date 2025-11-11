import { ComponentFixture, TestBed } from '@angular/core/testing';
import UserList from './user-list';
import { UserService } from '../../services/user.service';
import { Router } from '@angular/router';
import { User, Role, Type } from '../../interfaces/user.interface';
import { of } from 'rxjs';
import { CommonModule, AsyncPipe, TitleCasePipe } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';

describe('UserList Component', () => {
    let component: UserList;
    let fixture: ComponentFixture<UserList>;
    let userService: jasmine.SpyObj<UserService>;
    let router: jasmine.SpyObj<Router>;

    const mockUsers: User[] = [
        { id: "1", firstname: "John", lastname: "Doe", username: "john.doe", password: "password123", role: Role.USER, type: Type.EXTERNAL },
        { id: "2", firstname: "Jane", lastname: "Smith", username: "jane.smith", password: "password123", role: Role.USER, type: Type.INTERNAL },
        { id: "5", firstname: "Robert", lastname: "Wilson", username: "robert.wilson", password: "password123", role: Role.ADMIN, type: Type.INTERNAL }
    ];

    beforeEach(async () => {
        const userServiceSpy = jasmine.createSpyObj('UserService', ['getUsers', 'deleteUser']);
        const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

        await TestBed.configureTestingModule({
            imports: [
                UserList,
                CommonModule,
                RouterTestingModule,
                AsyncPipe,
                TitleCasePipe
            ],
            providers: [
                { provide: UserService, useValue: userServiceSpy },
                { provide: Router, useValue: routerSpy }
            ]
        }).compileComponents();

        userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
        router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

        userService.getUsers.and.returnValue(of(mockUsers));
        userService.deleteUser.and.returnValue(of(void 0));

        fixture = TestBed.createComponent(UserList);
        component = fixture.componentInstance;
        fixture.detectChanges();
        await fixture.whenStable();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should render a list of users', () => {
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;
        const textContent = (compiled.textContent || '').toLowerCase();

        mockUsers.forEach(user => {
            expect(textContent).toContain(user.firstname.toLowerCase());
            expect(textContent).toContain(user.lastname.toLowerCase());
        });
    });

    it('should navigate when adding a user', () => {
        component.onAddUser();
        expect(router.navigate).toHaveBeenCalledWith(['/usuarios/create-user']);
    });

    it('should navigate when editing a user', () => {
        component.onEditUser('5');
        expect(router.navigate).toHaveBeenCalledWith(['/usuarios', '5']);
    });

    it('should call deleteUser when onDeleteUser is triggered', () => {
        spyOn(window, 'confirm').and.returnValue(true);

        component.onDeleteUser('1');

        expect(userService.deleteUser).toHaveBeenCalledWith('1');
        // Test para verificar que isDeleting se actualiza
        expect(component.isDeleting()).toBe(null);
    });

    it('should not call deleteUser if confirm is false', () => {
        spyOn(window, 'confirm').and.returnValue(false);
        component.onDeleteUser('1');
        expect(userService.deleteUser).not.toHaveBeenCalled();
    });
});



