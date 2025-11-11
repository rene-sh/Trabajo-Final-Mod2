import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import UserById from './user-by-id';
import { UserService } from '../../services/user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { Role, Type, User } from '../../interfaces/user.interface';
import { of, throwError } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

describe('UserById Component', () => {
    let component: UserById;
    let fixture: ComponentFixture<UserById>;
    let userService: jasmine.SpyObj<UserService>;
    let router: jasmine.SpyObj<Router>;

    const mockUser: User = {
        id: '1',
        firstname: 'John',
        lastname: 'Doe',
        username: 'john.doe',
        password: 'password123',
        role: Role.USER,
        type: Type.EXTERNAL
    };

    beforeEach(async () => {
        const userServiceSpy = jasmine.createSpyObj('UserService', [
            'getUserById',
            'updateUser'
        ]);
        const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
        const routeSpy = {
            snapshot: {
                paramMap: {
                    get: (key: string) => (key === 'id' ? '1' : null)
                }
            }
        } as unknown as ActivatedRoute;

        await TestBed.configureTestingModule({
            imports: [UserById, ReactiveFormsModule, CommonModule],
            providers: [
                { provide: UserService, useValue: userServiceSpy },
                { provide: Router, useValue: routerSpy },
                { provide: ActivatedRoute, useValue: routeSpy }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(UserById);
        component = fixture.componentInstance;
        userService = TestBed.inject(UserService) as jasmine.SpyObj<UserService>;
        router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    });

    // ✅ Carga exitosa del usuario
    it('should load user successfully', fakeAsync(() => {
        userService.getUserById.and.returnValue(of(mockUser));

        component.ngOnInit();
        tick();

        expect(userService.getUserById).toHaveBeenCalledWith('1');
        expect(component.userForm.value.firstname).toBe(mockUser.firstname);
        expect(component.isLoading).toBeFalse();
        expect(router.navigate).not.toHaveBeenCalled();
    }));

    // ✅ Usuario no encontrado (null)
    it('should navigate if user is null', fakeAsync(() => {
        userService.getUserById.and.returnValue(of(null as any));

        component.ngOnInit();
        tick();

        expect(component.isLoading).toBeFalse();
        expect(router.navigate).toHaveBeenCalledWith(['/usuarios']);
    }));

    // ✅ Error al cargar usuario
    it('should navigate on error', fakeAsync(() => {
        const consoleSpy = spyOn(console, 'error');
        userService.getUserById.and.returnValue(throwError(() => new Error('Error loading user')));

        component.ngOnInit();
        tick();

        expect(consoleSpy).toHaveBeenCalled();
        expect(router.navigate).toHaveBeenCalledWith(['/usuarios']);
        expect(component.isLoading).toBeFalse();
    }));

    // ✅ Error al actualizar usuario
    it('should handle update error', fakeAsync(() => {
        spyOn(window, 'alert');
        userService.getUserById.and.returnValue(of(mockUser));
        userService.updateUser.and.returnValue(throwError(() => new Error('Update error')));

        component.ngOnInit();
        tick();

        component.userForm.patchValue(mockUser);
        component.onSubmit();
        tick();

        expect(component.isSubmitting).toBeFalse();
    }));

    // ✅ Actualización exitosa del usuario
    it('should update user successfully', fakeAsync(() => {
        userService.getUserById.and.returnValue(of(mockUser));
        userService.updateUser.and.returnValue(of(mockUser));

        component.ngOnInit();
        tick();

        component.userForm.patchValue(mockUser);
        component.onSubmit();
        tick();

        expect(router.navigate).toHaveBeenCalledWith(['/usuarios']);
    }));

    // Test para probar que los campos requeridos marcados como inválidos
    it('should mark required fields as invalid if empty', () => {
        component.userForm.setValue({
            firstname: '',
            lastname: '',
            username: '',
            password: '',
            role: Role.USER,
            type: Type.INTERNAL
        });

        Object.keys(component.userForm.controls).forEach(key => {
            component.userForm.get(key)?.markAsTouched();
        });

        expect(component.isFieldInvalid('firstname')).toBeTrue();
        expect(component.isFieldInvalid('lastname')).toBeTrue();
        expect(component.isFieldInvalid('username')).toBeTrue();
        expect(component.isFieldInvalid('password')).toBeTrue();
    });
});


