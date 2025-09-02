import { Request, Response } from "express";
import { CreateGoal } from "../../application/useCases/CreateGoal.js";
import { IGoalRepository } from "../../domain/repositories/IGoalRepository.js";

export class GoalController {
  private createGoalUseCase: CreateGoal;

  constructor(private goalRepo: IGoalRepository) {
    this.createGoalUseCase = new CreateGoal(goalRepo);
  }

  createGoal = async (req: Request, res: Response) => {
    const { title, description, dueDate } = req.body;
    try {
      const goal = await this.createGoalUseCase.execute(
        title,
        description,
        dueDate ? new Date(dueDate) : new Date()
      );
      res.json(goal);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };

  listGoals = async (req: Request, res: Response) => {
    try {
      const goals = await this.goalRepo.getAll();
      res.json(goals);
    } catch (err: any) {
      res.status(500).json({ error: err.message });
    }
  };
}
