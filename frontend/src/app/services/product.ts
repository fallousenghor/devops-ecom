import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class ProductService {

  API = 'http://localhost:3000/products';

  constructor(private readonly http: HttpClient) {}

  getProducts() {
    return this.http.get(this.API);
  }

  createProduct(product: any) {
    return this.http.post(this.API, product);
  }

  deleteProduct(id: number) {
    return this.http.delete(`${this.API}/${id}`);
  }
}