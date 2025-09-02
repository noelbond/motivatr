export class ChatMessage {
  constructor(
    public sender: "user" | "AI",
    public message: string,
    public timestamp: Date = new Date()
  ) {}
}
