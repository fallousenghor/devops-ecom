import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
})
export class ProductsComponent implements OnInit {

  products: { id: number; name: string; price: number }[] = [];

  lastResponse: unknown = null;


  constructor(private readonly productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.productService.getProducts().subscribe({
      next: (data: unknown) => {
        this.lastResponse = data;
        this.products = Array.isArray(data) ? (data as { id: number; name: string; price: number }[]) : [];
        console.log('Products raw response:', data);
        console.log('Products updated:', this.products);
      },
      error: (err) => {
        console.error('Failed to load products:', err);
      }
    });
  }

  deleteProduct(id: number) {
    this.productService.deleteProduct(id).subscribe(() => {
      this.loadProducts();
    });
  }
}