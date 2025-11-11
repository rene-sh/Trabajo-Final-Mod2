import { ComponentFixture, TestBed } from '@angular/core/testing';
import ProductCreate from './product-create';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { CarBrand, BRAND_LOGO } from '../../interfaces/product.interface';

describe('ProductCreate Component', () => {
    let component: ProductCreate;
    let fixture: ComponentFixture<ProductCreate>;
    let productService: jasmine.SpyObj<ProductService>;
    let router: jasmine.SpyObj<Router>;

    beforeEach(async () => {
        const productServiceSpy = jasmine.createSpyObj('ProductService', ['createProduct']);
        const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

        await TestBed.configureTestingModule({
            imports: [
                ReactiveFormsModule,
                CommonModule,
                RouterTestingModule,
                ProductCreate
            ],
            providers: [
                FormBuilder,
                { provide: ProductService, useValue: productServiceSpy },
                { provide: Router, useValue: routerSpy }
            ]
        }).compileComponents();

        productService = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
        router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

        fixture = TestBed.createComponent(ProductCreate);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    // Test para probar la creacion del componente
    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    //Test para probar la correcta inicializacion del formulario con valores por defecto
    it('should initialize the form with default values', () => {
        const form = component.productForm;
        expect(form).toBeTruthy();
        expect(form.get('brand')?.value).toBe('');
        expect(form.get('model')?.value).toBe('');
        expect(form.get('year')?.value).toBe(1930);
        expect(form.get('price')?.value).toBe(10);
        expect(form.get('imageUrl')?.value).toBe('');
        expect(form.get('available')?.value).toBe(false);
        expect(form.get('description')?.value).toBe('');
    });

    // Test de prueba del marcado correcto de los campos invalidos
    it('should mark required fields as invalid if empty', () => {
        const form = component.productForm;
        ['brand', 'model', 'imageUrl', 'description'].forEach(field => {
            form.get(field)?.setValue('');
            form.get(field)?.markAsTouched();
        });
        ['brand', 'model', 'imageUrl', 'description'].forEach(field => {
            expect(component.isFieldInvalid(field)).toBe(true);
        });
    });

    // Test de validacion de la actualizacion del campo imageUrl cuando se cambia la marca
    it('should patch imageUrl when brand changes', () => {
        component.onBrandChange(CarBrand.toyota);
        expect(component.productForm.get('imageUrl')?.value).toBe(BRAND_LOGO[CarBrand.toyota]);
    });

    //Test para probar el envio del formulario valido para la creacion de un producto
    it('should call createProduct and navigate on valid form submission', () => {
        const form = component.productForm;
        form.setValue({
            brand: CarBrand.toyota,
            model: 'Corolla',
            year: 2024,
            price: 28000,
            imageUrl: BRAND_LOGO[CarBrand.toyota],
            available: true,
            description: 'Nuevo Toyota'
        });
        productService.createProduct.and.returnValue(of({ id: '1', ...form.value }));
        component.onSubmit();
        expect(productService.createProduct).toHaveBeenCalledWith(form.value);
        expect(router.navigate).toHaveBeenCalledWith(['/productos']);
        expect(component.isSubmitting).toBe(true);
    });
    //Test de prueba de manejo de error al intentar crear un producto
    it('should handle error on createProduct failure', () => {
        const form = component.productForm;
        form.setValue({
            brand: CarBrand.toyota,
            model: 'Corolla',
            year: 2024,
            price: 28000,
            imageUrl: BRAND_LOGO[CarBrand.toyota],
            available: true,
            description: 'Nuevo Toyota'
        });
        productService.createProduct.and.returnValue(throwError(() => new Error('Error de prueba')));
        component.onSubmit();
        expect(productService.createProduct).toHaveBeenCalled();
        expect(component.isSubmitting).toBe(false);
    });

    it('should navigate to /productos on cancel', () => {
        component.onCancel();
        expect(router.navigate).toHaveBeenCalledWith(['/productos']);
    });
});
