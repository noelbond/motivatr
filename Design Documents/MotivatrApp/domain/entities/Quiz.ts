export class Quiz {
  public completed: boolean = false;

  constructor(
    public question: string,
    public type: "multiple-choice" | "true false" | "text",
    public answer: string
  ) {}

  markCompleted() {
    this.completed = true;
  }
}
