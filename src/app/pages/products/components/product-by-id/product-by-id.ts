import { ChangeDetectionStrategy, Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ProductService } from '../../services/product.service';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CarBrand, BRAND_LOGO } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-by-id',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './product-by-id.html',
  styleUrl: './product-by-id.css',
})
export default class ProductById implements OnInit {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  public productForm: FormGroup;
  public brands = Object.values(CarBrand);
  public isSubmitting = false;
  public isLoading = true;
  public productId: string = '';

  constructor() {
    this.productForm = this.fb.group({
      //id: [0],
      brand: ['', [Validators.required, Validators.minLength(2)]],
      model: ['', [Validators.required, Validators.minLength(3)]],
      year: [1930, [Validators.min(1930)]],
      price: [10, [Validators.min(10)]],
      imageUrl: ['', [Validators.required]],
      available: [false],
      description: ['', [Validators.required]]

    });
  }
  ngOnInit(): void {
    this.productId = this.route.snapshot.paramMap.get('id') || '';
    if (this.productId) {
      this.loadProduct();
    } else {
      this.router.navigate(['/productos']);
    }
  }
  onBrandChange(selectedBrand: CarBrand) {
    this.productForm.patchValue({
      imageUrl: BRAND_LOGO[selectedBrand] || ''
    });
  }

  loadProduct(): void {
    this.isLoading = true;
    this.productService.getProductById(this.productId).subscribe({
      next: (product) => {
        if (product) {
          this.productForm.patchValue(product);
          console.log('Producto cargado:', product);
          this.isLoading = false;
        } else {
          console.warn('Producto no encontrado, aplicando redirect...');
          this.isLoading = false;
          this.router.navigate(['/productos']);
        }
        //  this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading Product:', error);
        this.isLoading = false;
        alert('Error al cargar el producto');
        this.router.navigate(['/productos']);
      }
    });
  }

  onSubmit(): void {
    if (this.productForm.valid) {
      this.isSubmitting = true;
      this.productService.updateProduct(this.productId, this.productForm.value).subscribe({
        next: () => {
          console.log('Producto actualizado ok');
          this.isSubmitting = false;
          this.router.navigate(['/productos']);
        },
        error: (error) => {
          console.error('Error updating Product:', error);
          this.isSubmitting = false;
          alert('No se pudo actualizar el producto');
        }
      });
    } else {
      Object.keys(this.productForm.controls).forEach(key => {
        this.productForm.get(key)?.markAllAsTouched();
      });
    }
  }

  onCancel(): void {
    this.router.navigate(['/productos']);
  }
  getErrorMessage(fieldName: string): string {
    const control = this.productForm.get(fieldName);

    if (control?.hasError('required')) {
      return `${fieldName} es requerido`;
    }
    if (control?.hasError('minlength')) {
      const minLength = control.errors?.['minlength'].requiredLength
      return `${fieldName} debe tener al menos ${minLength} caracteres`;
    }
    return '';
  }
  isFieldInvalid(fieldName: string): boolean {
    const control = this.productForm.get(fieldName);
    return !!(control?.invalid && control?.touched);
  }
}
