export class Product {
  constructor(
    public readonly id: string,
    public name: string,
    public stock: number,
    public price: number
  ) {
    if (stock < 0) {
      throw new Error("Stock no puede ser negativo");
    }
  }
}
