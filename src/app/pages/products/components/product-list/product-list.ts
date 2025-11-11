import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Router } from '@angular/router';
import { Observable } from 'rxjs';
import { Product } from '../../interfaces/product.interface';
import { AsyncPipe, CommonModule, TitleCasePipe } from '@angular/common';

@Component({
  selector: 'app-product-list',
  imports: [AsyncPipe, TitleCasePipe, CommonModule],
  templateUrl: './product-list.html',
  styleUrls: ['./product-list.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProductList {
  private productService = inject(ProductService);
  private router = inject(Router);

  public isDeleting = signal<string | null>(null);

  public product$: Observable<Product[]> = this.productService.getProducts();

  onAddProduct(): void {
    this.router.navigate(['./productos/create-product']);
  }

  onEditProduct(id: string): void {
    this.router.navigate(['/productos', id]);
  }

  onDeleteProduct(id: string): void {
    if (confirm('Esta seguro de eliminar este producto?')) {
      this.isDeleting.set(id);

      this.productService.deleteProduct(id).subscribe({
        next: () => {
          //Recarga de lista de productos
          this.product$ = this.productService.getProducts();
          this.isDeleting.set(null);
        },
        error: (error) => {
          console.error('Error deleting user:', error);
          this.isDeleting.set(null);
          alert('Error al eliminar un producto');
        }
      });
    }
  }

}
