export class User {
  private _id: string;
  private _name: string;
  private _email: string;
  private _isActive: boolean;

  constructor(
    id: string,
    name: string,
    email: string,
    isActive: boolean = true,
  ) {
    this.validateEmail(email);
    this._id = id;
    this._name = name;
    this._email = email;
    this._isActive = isActive;
  }

  public get id(): string {
    return this._id;
  }

  public get name(): string {
    return this._name;
  }

  public get email(): string {
    return this._email;
  }

  public get isActive(): boolean {
    return this._isActive;
  }

  public changeEmail(newEmail: string): void {
    this.validateEmail(newEmail);
    this._email = newEmail;
  }

  public deactivate(): void {
    if (!this._isActive) {
      throw new Error('User is already deactivated');
    }
    this._isActive = false;
  }

  private validateEmail(email: string): void {
    if (!email.includes('@')) {
      throw new Error('Invalid email format');
    }
  }
}
