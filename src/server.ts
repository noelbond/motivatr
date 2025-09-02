import express, { Request, Response, NextFunction } from "express";
import { InMemoryGoalRepository } from "./infrastructure/repositories/InMemoryGoalRepository.js";
import { GoalController } from "./interfaces/controllers/GoalController.js";

const app = express();
const port = 3000;

app.use(express.json());

const goalRepo = new InMemoryGoalRepository();
const goalController = new GoalController(goalRepo);

app.post("/goals", goalController.createGoal);
app.get("/goals", goalController.listGoals);

// Error Handler with proper types
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  console.error(err);
  res.status(500).json({ error: err.message });
});

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
