import { Product } from "../entities/Product";

interface CreateProductDTO {
  id: string;
  name: string;
  stock: number;
  price: number;
}

export class CreateProduct {
  execute(data: CreateProductDTO): Product {
    return new Product(data.id, data.name, data.stock, data.price);
  }
}
