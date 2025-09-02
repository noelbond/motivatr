import { IGoalRepository } from "../../domain/repositories/IGoalRepository.js";
import { Goal } from "../../domain/entities/Goal.js";

export class InMemoryGoalRepository implements IGoalRepository {
  private goals: Goal[] = [];

  async getById(id: string): Promise<Goal | null> {
    return this.goals.find((g) => g.id === id) || null;
  }

  async getAll(): Promise<Goal[]> {
    return this.goals;
  }

  async save(goal: Goal): Promise<void> {
    const index = this.goals.findIndex((g) => g.id === goal.id);
    if (index >= 0) {
      this.goals[index] = goal;
    } else {
      this.goals.push(goal);
    }
  }

  async delete(id: string): Promise<void> {
    this.goals = this.goals.filter((g) => g.id !== id);
  }
}
