import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import ProductById from './product-by-id';
import { ProductService } from '../../services/product.service';
import { Router, ActivatedRoute } from '@angular/router';
import { of, throwError } from 'rxjs';
import { CommonModule } from '@angular/common';
import { CarBrand } from '../../interfaces/product.interface';

describe('ProductById Component', () => {
    let component: ProductById;
    let fixture: ComponentFixture<ProductById>;
    let productService: jasmine.SpyObj<ProductService>;
    let router: jasmine.SpyObj<Router>;

    const mockProduct = {
        id: '1',
        brand: 'toyota',
        model: 'Corolla Cross',
        year: 2024,
        price: 27900,
        imageUrl: CarBrand.toyota,
        available: false,
        description: 'Descripcion1'
    };

    beforeEach(async () => {
        const productServiceSpy = jasmine.createSpyObj('ProductService', ['getProductById', 'updateProduct']);
        const routerSpy = jasmine.createSpyObj('Router', ['navigate']);
        const routeSpy = {
            snapshot: { paramMap: { get: (key: string) => (key === 'id' ? '1' : '') } }
        } as unknown as ActivatedRoute;

        await TestBed.configureTestingModule({
            imports: [ProductById, ReactiveFormsModule, CommonModule],
            providers: [
                { provide: ProductService, useValue: productServiceSpy },
                { provide: Router, useValue: routerSpy },
                { provide: ActivatedRoute, useValue: routeSpy }
            ]
        }).compileComponents();

        fixture = TestBed.createComponent(ProductById);
        component = fixture.componentInstance;
        productService = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
        router = TestBed.inject(Router) as jasmine.SpyObj<Router>;
    });

    // Test para probar carga exitosa del producto
    it('should load product successfully', fakeAsync(() => {
        productService.getProductById.and.returnValue(of(mockProduct));
        component.ngOnInit();
        tick();
        expect(productService.getProductById).toHaveBeenCalledWith('1');
        expect(component.productForm.value.brand).toBe(mockProduct.brand);
        expect(component.isLoading).toBeFalse();
    }));

    // Test para probar producto no encontrado 
    it('should redirect if product not found', fakeAsync(() => {
        productService.getProductById.and.returnValue(of(null as any));
        component.ngOnInit();
        tick();
        expect(router.navigate).toHaveBeenCalledWith(['/productos']);
        expect(component.isLoading).toBeFalse();
    }));

    // Test para probar error al cargar producto
    it('should handle load error', fakeAsync(() => {
        const consoleSpy = spyOn(console, 'error');
        productService.getProductById.and.returnValue(throwError(() => new Error('Error loading product')));
        component.ngOnInit();
        tick();
        expect(consoleSpy).toHaveBeenCalled();
        expect(router.navigate).toHaveBeenCalledWith(['/productos']);
        expect(component.isLoading).toBeFalse();
    }));

    // Test para probar error al actualizar producto
    it('should handle update error', fakeAsync(() => {
        spyOn(window, 'alert');
        productService.getProductById.and.returnValue(of(mockProduct));
        productService.updateProduct.and.returnValue(throwError(() => new Error('Update error')));
        component.ngOnInit();
        tick();
        component.productForm.patchValue(mockProduct);
        component.onSubmit();
        tick();

        expect(component.isSubmitting).toBeFalse();
        expect(window.alert).toHaveBeenCalledWith('No se pudo actualizar el producto');
    }));

    // Test para probar la actualización exitosa
    it('should update product successfully', fakeAsync(() => {
        productService.getProductById.and.returnValue(of(mockProduct));
        productService.updateProduct.and.returnValue(of(mockProduct));
        component.ngOnInit();
        tick();
        component.productForm.patchValue(mockProduct);
        component.onSubmit();
        tick();

        expect(component.isSubmitting).toBeFalse();  // Ahora pasa
        expect(router.navigate).toHaveBeenCalledWith(['/productos']);
    }));

    // Test para probar las validaciones del formulario
    it('should mark required fields as invalid if empty', () => {
        // Vaciar todos los campos
        component.productForm.setValue({
            brand: '',
            model: '',
            year: 1930,
            price: 10,
            imageUrl: '',
            available: false,
            description: ''
        });
        Object.keys(component.productForm.controls).forEach(key => {
            component.productForm.get(key)?.markAsTouched();
        });

        expect(component.isFieldInvalid('brand')).toBeTrue();
        expect(component.isFieldInvalid('model')).toBeTrue();
        expect(component.isFieldInvalid('imageUrl')).toBeTrue();
        expect(component.isFieldInvalid('description')).toBeTrue();
    });
});
