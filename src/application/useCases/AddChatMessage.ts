import { IGoalRepository } from "../../domain/repositories/IGoalRepository";
import { ChatMessage } from "../../domain/entities/ChatMessage";

export class addChatMessage {
  constructor(private goalRepo: IGoalRepository) {}

  async execute(goalId: string, message: ChatMessage) {
    const goal = await this.goalRepo.getById(goalId);
    if (!goal) throw new Error("Goal not found");

    goal.addChatMessage(message);
    await this.goalRepo.save(goal);
  }
}
