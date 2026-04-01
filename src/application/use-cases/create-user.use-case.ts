import { Injectable, Inject } from '@nestjs/common';
import { User } from '../../domain/models/user.entity';
import type { UserRepositoryPort } from '../../domain/ports/user.repository.port';
import type { EmailSenderPort } from '../../domain/ports/email.sender.port';

export interface CreateUserCommand {
  name: string;
  email: string;
}

@Injectable()
export class CreateUserUseCase {
  constructor(
    @Inject('UserRepositoryPort')
    private readonly userRepository: UserRepositoryPort,
    @Inject('EmailSenderPort')
    private readonly emailSender: EmailSenderPort,
  ) {}

  public async execute(command: CreateUserCommand): Promise<User> {
    const id = Math.random().toString(36).substring(7);
    // Entity applies its internal validations (e.g. email format) on creation
    const user = new User(id, command.name, command.email);

    await this.userRepository.save(user);
    await this.emailSender.sendWelcomeEmail(user.email, user.name);

    return user;
  }
}
