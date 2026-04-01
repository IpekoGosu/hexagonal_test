import { Module } from '@nestjs/common';
import { UserController } from './infrastructure/adapters/web/user.controller';
import { CreateUserUseCase } from './application/use-cases/create-user.use-case';
import { GetUsersUseCase } from './application/use-cases/get-users.use-case';
import { UpdateUserEmailUseCase } from './application/use-cases/update-user-email.use-case';
import { MockUserRepository } from './infrastructure/adapters/persistence/mock-user.repository';
import { MockEmailSender } from './infrastructure/adapters/notifications/mock-email.sender';

@Module({
  controllers: [UserController],
  providers: [
    CreateUserUseCase,
    GetUsersUseCase,
    UpdateUserEmailUseCase,
    {
      provide: 'UserRepositoryPort',
      useClass: MockUserRepository,
    },
    {
      provide: 'EmailSenderPort',
      useClass: MockEmailSender,
    },
  ],
})
export class UserModule {}
