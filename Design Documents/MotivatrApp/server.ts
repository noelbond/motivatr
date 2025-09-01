import * as express from "express";
import * as bodyParser from "body-parser";
import { InMemoryGoalRepository } from "./infrastructure/repositories/InMemoryGoalRepository.js";
import { GoalController } from "./interfaces/controllers/GoalController.js";

const app = express();
const port = 3000;

app.use(bodyParser.json());

// Repository and Controller
const goalRepo = new InMemoryGoalRepository();
const goalController = new GoalController(goalRepo);

// Routes
app.post("/goals", goalController.createGoal);
app.get("/goals", goalController.listGoals);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
