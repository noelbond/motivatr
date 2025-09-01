import { IGoalRepository } from "../../domain/repositories/IGoalRepository.js";

export class CompleteStep {
  constructor(private goalRepo: IGoalRepository) {}

  async execute(goalId: string, stepPath: number[]) {
    const goal = await this.goalRepo.getById(goalId);
    if (!goal) throw new Error("Goal not found");

    let currentStep: any = goal;
    for (const index of stepPath) {
      currentStep = currentStep.getSteps
        ? currentStep.getSteps()[index]
        : currentStep.getSubsteps()[index];
      if (!currentStep) throw new Error("Step path invalid");
    }

    currentStep.markCompleted();
    await this.goalRepo.save(goal);
  }
}
