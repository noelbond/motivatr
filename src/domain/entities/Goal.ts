import { Step } from "./Step.js";
import { Resource } from "./Resource.js";
import { ChatMessage } from "./ChatMessage.js";
import { Badge } from "./Badge.js";

export class Goal {
  private steps: Step[] = [];
  private resources: Resource[] = [];
  private chatLog: ChatMessage[] = [];
  private badges: Badge[] = [];
  private streak: number = 0;
  private completed: boolean = false;

  constructor(
    public id: string,
    public title: string,
    public description: string,
    public dueDate: Date
  ) {}

  //Steps
  addStep(step: Step) {
    this.steps.push(step);
  }
  getSteps() {
    return this.steps;
  }
  markStepCompleted(index: number) {
    const step = this.steps[index];
    if (step) {
      step.markCompleted();
      this.updateProgress();
    }
  }

  //Resources
  addResource(resource: Resource) {
    this.resources.push(resource);
  }
  getResources() {
    return this.resources;
  }

  //Chat
  addChatMessage(msg: ChatMessage) {
    this.chatLog.push(msg);
  }
  getChatLog() {
    return this.chatLog;
  }

  //Badge
  addBadge(badge: Badge) {
    this.badges.push(badge);
  }
  getBadges() {
    return this.badges;
  }
  //Progress
  getProgress(): number {
    if (!this.steps.length) return 0;
    const total = this.steps.length;
    const completedProgress = this.steps.reduce(
      (acc, step) => acc + step.getProgress() / 100,
      0
    );
    return (completedProgress / total) * 100;
  }

  private updateProgress() {
    if (this.getProgress() === 100) {
      this.completed = true;
      this.streak += 1;
    }
  }

  //Streak
  getStreak() {
    return this.streak;
  }

  markCompleted() {
    this.completed = true;
  }
}
