import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { ProductService } from './product.service';
import { CarBrand, Product } from '../interfaces/product.interface';

describe('ProductService', () => {
    let service: ProductService;
    let httpMock: HttpTestingController;

    const mockProducts: Product[] = [
        {
            id: '1',
            brand: 'toyota',
            model: 'Corolla Cross',
            year: 2024,
            price: 27900,
            imageUrl: CarBrand.toyota,
            available: true,
            description: 'SUV familiar confiable'
        },
        {
            id: '2',
            brand: 'honda',
            model: 'Civic Touring',
            year: 2023,
            price: 31000,
            imageUrl: CarBrand.honda,
            available: false,
            description: 'Sedán elegante y eficiente'
        }
    ];

    beforeEach(() => {
        TestBed.configureTestingModule({
            imports: [HttpClientTestingModule],
            providers: [ProductService]
        });

        service = TestBed.inject(ProductService);
        httpMock = TestBed.inject(HttpTestingController);
    });

    afterEach(() => {
        httpMock.verify(); // Verifica que no haya solicitudes pendientes
    });

    // Test para probar funcion getProducts()
    it('should fetch all products from API', () => {
        service.getProducts().subscribe(products => {
            expect(products.length).toBe(2);
            expect(products).toEqual(mockProducts);
        });

        const req = httpMock.expectOne('http://localhost:3000/products');
        expect(req.request.method).toBe('GET');
        req.flush(mockProducts);
    });

    // test para probar funcion getProductById()
    it('should fetch a single product by ID', () => {
        const productId = '1';
        const expectedProduct = mockProducts[0];

        service.getProductById(productId).subscribe(product => {
            expect(product).toEqual(expectedProduct);
        });

        const req = httpMock.expectOne(`http://localhost:3000/products/${productId}`);
        expect(req.request.method).toBe('GET');
        req.flush(expectedProduct);
    });

    // Test para probar funcion updateProduct()
    it('should update a product and return the updated object', () => {
        const updatedProduct: Product = {
            ...mockProducts[0],
            price: 28500,
            description: 'SUV actualizada con nuevo precio'
        };

        service.updateProduct(updatedProduct.id, updatedProduct).subscribe(product => {
            expect(product).toEqual(updatedProduct);
        });

        const req = httpMock.expectOne(`http://localhost:3000/products/${updatedProduct.id}`);
        expect(req.request.method).toBe('PUT');
        expect(req.request.body).toEqual(updatedProduct);

        req.flush(updatedProduct); // Simula respuesta exitosa
    });

    // Test para probar funcion deleteProduct()
    it('should delete a product by ID', () => {
        const productId = '2';

        service.deleteProduct(productId).subscribe({
            next: (response) => {
                // ✅ Acepta null, undefined o cuerpo vacío {}
                const isValidResponse =
                    response === null ||
                    response === undefined ||
                    (typeof response === 'object' && Object.keys(response).length === 0);
                expect(isValidResponse).toBeTrue();
            },
            error: () => fail('Should not fail on successful delete'),
        });

        const req = httpMock.expectOne(`http://localhost:3000/products/${productId}`);
        expect(req.request.method).toBe('DELETE');

        // Test que simula que el backend devuelve null
        req.flush({});
    });
    0
});


