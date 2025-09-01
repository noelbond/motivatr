import { Request, Response } from "express";
import { IGoalRepository } from "../../domain/repositories/IGoalRepository.js";
import { Goal } from "../../domain/entities/Goal.js";

export class GoalController {
  constructor(private goalRepo: IGoalRepository) {}

  createGoal = async (req: Request, res: Response) => {
    const { title, description, dueDate } = req.body;
    try {
      const goal = new Goal(
        Date.now().toString(),
        title,
        description,
        dueDate ? new Date(dueDate) : new Date()
      );
      await this.goalRepo.save(goal);
      res.json(goal);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };

  listGoals = async (req: Request, res: Response) => {
    try {
      const goals = await this.goalRepo.getAll();
      res.json(goals);
    } catch (error: any) {
      res.status(500).json({ error: error.message });
    }
  };
}
