import { ComponentFixture, TestBed } from '@angular/core/testing';
import ProductList from './product-list';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';
import { Product } from '../../interfaces/product.interface';
import { of } from 'rxjs';
import { CommonModule } from '@angular/common';
import { RouterTestingModule } from '@angular/router/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';
import { CarBrand } from '../../interfaces/product.interface';

describe('ProductList Component', () => {
    let component: ProductList;
    let fixture: ComponentFixture<ProductList>;
    let productService: jasmine.SpyObj<ProductService>;
    let router: jasmine.SpyObj<Router>;

    const mockProducts: Product[] = [
        { id: "1", brand: "toyota", model: "Corolla Cross", year: 2024, price: 27900, imageUrl: CarBrand.toyota, available: false, description: "Descripcion1" },
        { id: "4", brand: "honda", model: "Civic Touring", year: 2024, price: 31700, imageUrl: CarBrand.honda, available: true, description: "Descripcion2" },
        { id: "5", brand: "chevrolet", model: "Tracker Premier", year: 2023, price: 29000, imageUrl: CarBrand.chevy, available: true, description: "Descripcion3" }
    ];



    beforeEach(async () => {
        const productServiceSpy = jasmine.createSpyObj('ProductService', ['getProducts', 'deleteProduct']);
        const routerSpy = jasmine.createSpyObj('Router', ['navigate']);

        await TestBed.configureTestingModule({
            imports: [
                ProductList,
                CommonModule,
                RouterTestingModule,
                HttpClientTestingModule
            ],
            providers: [
                { provide: ProductService, useValue: productServiceSpy },
                { provide: Router, useValue: routerSpy }
            ]
        }).compileComponents();

        productService = TestBed.inject(ProductService) as jasmine.SpyObj<ProductService>;
        router = TestBed.inject(Router) as jasmine.SpyObj<Router>;

        productService.getProducts.and.returnValue(of(mockProducts));
        productService.deleteProduct.and.returnValue(of(void 0));

        fixture = TestBed.createComponent(ProductList);
        component = fixture.componentInstance;
        fixture.detectChanges();
        await fixture.whenStable();
    });

    it('should create the component', () => {
        expect(component).toBeTruthy();
    });

    it('should render a list of products', () => {
        fixture.detectChanges();
        const compiled = fixture.nativeElement as HTMLElement;

        // Test para probar la conversion de todo el contenido del DOM a minúsculas
        const textContent = (compiled.textContent || '').toLowerCase();

        // Test de verificacion que cada producto esté presente en el DOM
        mockProducts.forEach(product => {
            expect(textContent).toContain(product.brand.toLowerCase());
            expect(textContent).toContain(product.model.toLowerCase());
        });
    });


    it('should navigate when adding a product', () => {
        component.onAddProduct();
        expect(router.navigate).toHaveBeenCalledWith(['./productos/create-product']);
    });

    it('should navigate when editing a product', () => {
        component.onEditProduct('4');
        expect(router.navigate).toHaveBeenCalledWith(['/productos', '4']);
    });

    it('should call deleteProduct when onDeleteProduct is triggered', () => {
        spyOn(window, 'confirm').and.returnValue(true); // simulamos confirm = true
        component.onDeleteProduct('1');
        expect(productService.deleteProduct).toHaveBeenCalledWith('1');
    });
});

