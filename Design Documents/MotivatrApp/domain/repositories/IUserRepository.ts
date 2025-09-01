import { User } from "../entities/User.js";

export interface IUserRepository {
  getById(id: string): Promise<User | null>;
  save(user: User): Promise<void>;
  delete(id: string): Promise<void>;
}
