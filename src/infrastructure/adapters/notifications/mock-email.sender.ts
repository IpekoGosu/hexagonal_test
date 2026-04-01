import { Injectable, Logger } from '@nestjs/common';
import type { EmailSenderPort } from '../../../domain/ports/email.sender.port';

@Injectable()
export class MockEmailSender implements EmailSenderPort {
  private readonly logger = new Logger(MockEmailSender.name);

  public sendWelcomeEmail(email: string, name: string): Promise<void> {
    this.logger.log(
      `[MOCK EMAIL] Sending welcome email to ${name} at ${email}`,
    );
    return Promise.resolve();
  }

  public sendEmailChangedNotice(
    oldEmail: string,
    newEmail: string,
  ): Promise<void> {
    this.logger.log(
      `[MOCK EMAIL] Notice: Email changed from ${oldEmail} to ${newEmail}`,
    );
    return Promise.resolve();
  }
}
