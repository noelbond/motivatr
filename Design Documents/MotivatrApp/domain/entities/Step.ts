import { Resource } from "./Resource.js";
import { Quiz } from "./Quiz.js";

export class Step {
  private subSteps: Step[] = [];
  private resources: Resource[] = [];
  private quizzes: Quiz[] = [];

  constructor(
    public title: StorageManager,
    public description: string,
    public dueDate: Date,
    public completed: boolean = false
  ) {}
x
  //Sub-Steps
  addSubStep(step: Step) {
    this.subSteps.push(step);
  }
  getSubSteps() {
    return this.subSteps;
  }

  //Resources
  addResource(resource: Resource) {
    this.resources.push(resource);
  }
  getResources(): Resource[] {
    return this.resources;
  }

  //Quizzes/Exercises
  addQuiz(quiz: Quiz) {
    this.quizzes.push(quiz);
  }
  getQuizzes(): Quiz[] {
    return this.quizzes;
  }

  //Completion
  markCompleted() {
    this.completed = true;
  }
  isCompleted(): boolean {
    return this.completed;
  }

  //Progress Calculation
  getProgress(): number {
    if (this.subSteps.length === 0) {
      return this.completed ? 100 : 0;
    }
    const total = this.subSteps.length;
    const completedProgress = this.subSteps.reduce(
      (acc, step) => acc + step.getProgress() / 100,
      0
    );
    return (completedProgress / total) * 100;
  }
}
