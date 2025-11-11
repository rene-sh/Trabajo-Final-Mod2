import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { Product } from '../interfaces/product.interface';

@Injectable({
  providedIn: 'root'
})

export class ProductService {
  private httprequest = inject(HttpClient);
  public url: string = 'http://localhost:3000/products';

  getProducts(): Observable<Product[]> {
    return this.httprequest.get<Product[]>(this.url);
  }
  getProductById(id: string): Observable<Product> {
    return this.httprequest.get<Product>(`${this.url}/${id}`);
  }

  createProduct(product: Product): Observable<Product> {
    console.log('Creando producto:', product);
    return this.httprequest.post<Product>(this.url, product)
  }
  updateProduct(id: string, product: Product): Observable<Product> {
    return this.httprequest.put<Product>(`${this.url}/${id}`, product);
  }
  deleteProduct(id: string): Observable<void> {
    return this.httprequest.delete<void>(`${this.url}/${id}`);
  }
}


//CODIGO DE PRUEBA PARA METODOS DE CARGA DEL JSON DESDE PUBLIC
//export class ProductService {
//  private httprequest = inject(HttpClient);
//  public url: string = 'cars.json';
//  private products: Product[] = [];
//
//Obtener la lista de los productos
//  getProducts(): Observable<Product[]> {
//    if (this.products.length > 0) {
//      return new Observable<Product[]>(observer => {
//        observer.next(this.products);
//        observer.complete();
//      });
//    } else {
//      console.log('Cargando desde URL:', this.url);
//      return this.httprequest.get<Product[]>(this.url).pipe(
//        tap((data) => this.products = data)
//      );
//    }
//  }
//metodo para crear el producto
//  createProduct(product: Product): Observable<Product> {
//    const lastId = this.products.length ? Math.max(...this.products.map(p => p.id)) : 0;
//   const newProduct: Product = { ...product, id: lastId + 1 };
//    this.products.push(newProduct);

//    return new Observable<Product>(observer => {
//      observer.next(newProduct);
//      observer.complete();
//    });

//return this.httprequest.post<Product>(this.url, product)
//    console.log('Punto de control para creacion de producto en servicio', product);
//  }
//}
