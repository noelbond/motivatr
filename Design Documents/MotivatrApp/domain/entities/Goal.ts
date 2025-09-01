export class Goal {
  private completed: boolean = false;

  constructor(
    public id: string,
    public title: string,
    public description: string,
    public dueDate: Date
  ) {}

  isCompleted(): boolean {
    return this.completed;
  }

  markCompleted() {
    this.completed = true;
  }
}
