export type Role = "ADMIN" | "EMPLEADO";

export class User {
  constructor(
    public readonly id: string,
    public email: string,
    public password: string,
    public role: Role
  ) {}
}
