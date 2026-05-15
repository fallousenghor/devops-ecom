import { Injectable } from '@nestjs/common';

export interface Product {
  id: number;
  name: string;
  price: number;
}

@Injectable()
export class ProductsService {
  private products: Product[] = [
    { id: 1, name: 'Produit 1', price: 10 },
  ];

  findAll() {
    return this.products;
  }

  create(product: Product) {
    this.products.push(product);
    return product;
  }

  delete(id: number) {
    this.products = this.products.filter((p) => p.id !== id);
    return { message: 'Deleted' };
  }
}
