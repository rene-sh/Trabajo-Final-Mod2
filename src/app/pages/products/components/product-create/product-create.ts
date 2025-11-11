import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { CarBrand, BRAND_LOGO } from '../../interfaces/product.interface';

@Component({
  selector: 'app-product-create',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ProductCreate {
  private fb = inject(FormBuilder);
  private productService = inject(ProductService);
  private router = inject(Router);

  public productForm: FormGroup;
  public brands = Object.values(CarBrand);
  public isSubmitting = false;

  constructor() {
    this.productForm = this.fb.group({
      //id: [0],
      brand: ['', [Validators.required, Validators.minLength(2)]],
      model: ['', [Validators.required, Validators.minLength(3)]],
      year: [1930, [Validators.min(1930)]],
      price: [10, [Validators.min(10)]],
      //role: [Role.USER, [Validators.required]],
      imageUrl: ['', [Validators.required]],
      available: [false],
      description: ['', [Validators.required]]
    })
  }
  onBrandChange(selectedBrand: CarBrand) {
    this.productForm.patchValue({
      imageUrl: BRAND_LOGO[selectedBrand] || ''
    });
  }
  onSubmit(): void {
    if (this.productForm.valid) {
      this.isSubmitting = true;

      //this.productService.getProducts().subscribe(products => {
      // Encontrar el id más alto y sumar 1
      //const lastId = products.length ? Math.max(...products.map(u => u.id)) : 0;
      //const newProduct = { ...this.productForm.value, id: lastId + 1 };
      //console.log('ultimo producto rs:', newProduct);

      //this.userService.createUser(this.userForm.value)
      this.productService
        .createProduct(this.productForm.value)
        .subscribe({
          next: (res) => {
            console.log('Respuesta del servidor:', res);
            console.log(`producto creado: ${res.model} con id: ${res.id}`);
            this.router.navigate(['/productos']);
          },
          error: (err: unknown) => {
            console.log('Error al crear producto', err);
            this.isSubmitting = false;
          }
        });
    }
  }
  onCancel(): void {
    this.router.navigate(['/productos']);
  }

  getErrorMessage(fieldname: string): string {
    const control = this.productForm.get(fieldname);
    if (control?.hasError('required')) {
      return `${fieldname} es requerido`
    }

    if (control?.hasError('minLength')) {
      const minLength = control.errors?.['minLength'].requiredLength;
      return `${fieldname} debe tener al menos ${minLength} caracteres`;
    }

    return '';
  }

  isFieldInvalid(fieldName: string): boolean {
    const control = this.productForm.get(fieldName);
    return !!(control?.invalid && control?.touched);
  }
}

