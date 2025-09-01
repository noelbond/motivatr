import { Goal } from "../entities/Goal.js";

export interface IGoalRepository {
  getById(id: string): Promise<Goal | null>;
  getAll(): Promise<Goal[]>;
  save(goal: Goal): Promise<void>;
  delete(id: string): Promise<void>;
}
