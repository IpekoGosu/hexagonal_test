export interface EmailSenderPort {
  sendWelcomeEmail(email: string, name: string): Promise<void>;
  sendEmailChangedNotice(oldEmail: string, newEmail: string): Promise<void>;
}
