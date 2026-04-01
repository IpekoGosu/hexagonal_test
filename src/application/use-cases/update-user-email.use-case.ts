import { Injectable, Inject, NotFoundException } from '@nestjs/common';
import { User } from '../../domain/models/user.entity';
import type { UserRepositoryPort } from '../../domain/ports/user.repository.port';
import type { EmailSenderPort } from '../../domain/ports/email.sender.port';

export interface UpdateUserEmailCommand {
  userId: string;
  newEmail: string;
}

@Injectable()
export class UpdateUserEmailUseCase {
  constructor(
    @Inject('UserRepositoryPort')
    private readonly userRepository: UserRepositoryPort,
    @Inject('EmailSenderPort')
    private readonly emailSender: EmailSenderPort,
  ) {}

  public async execute(command: UpdateUserEmailCommand): Promise<User> {
    const user = await this.userRepository.findById(command.userId);

    if (!user) {
      throw new NotFoundException(`User with ID ${command.userId} not found`);
    }

    const oldEmail = user.email;

    // The Use Case delegates to the Domain Entity to enforce business rules
    user.changeEmail(command.newEmail);

    await this.userRepository.save(user);
    await this.emailSender.sendEmailChangedNotice(oldEmail, user.email);

    return user;
  }
}
