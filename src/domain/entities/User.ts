export class User {
  userID: string;
  username: string;
  private hashedPassword: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: number;
  subscriptionTier: "free" | "basic" | "pro";
  subscriptionStatus: boolean;

  constructor(params: {
    userID: string;
    username: string;
    hashedPassword: string;
    firstName: string;
    lastName: string;
    email: string;
    phone: number;
    subscriptionTier: "free" | "basic" | "pro";
    subscriptionStatus: boolean;
  }) {
    this.userID = params.userID;
    this.username = params.username;
    this.hashedPassword = params.hashedPassword;
    this.firstName = params.firstName;
    this.lastName = params.lastName;
    this.email = params.email;
    this.phone = params.phone;
    this.subscriptionTier = params.subscriptionTier;
    this.subscriptionStatus = params.subscriptionStatus;
  }

  public isSubscribed(): boolean {
    return this.subscriptionStatus;
  }
}
