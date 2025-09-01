import { IGoalRepository } from "../../domain/repositories/IGoalRepository.js";
import { Goal } from "../../domain/entities/Goal.js";

export class CreateGoal {
  constructor(private goalRepo: IGoalRepository) {}

  async execute(
    title: string,
    description: string,
    dueDate: Date
  ): Promise<Goal> {
    const id = Date.now().toString();
    const goal = new Goal(id, title, description, dueDate);
    await this.goalRepo.save(goal);
    return goal;
  }
}
