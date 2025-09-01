import { IGoalRepository } from "../../domain/repositories/IGoalRepository.js";
import { Resource } from "../../domain/entities/Resource.js";

export class AddResourceToStep {
  constructor(private goalRepo: IGoalRepository) {}

  async execute(goalId: string, stepPath: number[], resource: Resource) {
    const goal = await this.goalRepo.getById(goalId);
    if (!goal) throw new Error("Goal not found");

    let currentStep: any = goal;
    for (const index of stepPath) {
      currentStep = currentStep.getSteps
        ? currentStep.getSteps()[index]
        : currentStep.getSubSets()[index];
      if (!currentStep) throw new Error("Step path invalid");
    }

    currentStep.addResource(resource);
    await this.goalRepo.save(goal);
  }
}
