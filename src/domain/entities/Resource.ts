export class Resource {
  constructor(
    public title: string,
    public type: "link" | "video" | "file" | "course",
    public url: string
  ) {}
}
