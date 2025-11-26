import { CreateProduct } from "./create-product";

describe("CreateProduct", () => {
  it("debe crear un producto válido", () => {
    const useCase = new CreateProduct();

    const product = useCase.execute({
      id: "1",
      name: "Teclado",
      stock: 10,
      price: 5000
    });

    expect(product.name).toBe("Teclado");
    expect(product.stock).toBe(10);
  });

  it("no debe permitir stock negativo", () => {
    const useCase = new CreateProduct();

    expect(() =>
      useCase.execute({
        id: "2",
        name: "Mouse",
        stock: -5,
        price: 2000
      })
    ).toThrow();
  });
});
