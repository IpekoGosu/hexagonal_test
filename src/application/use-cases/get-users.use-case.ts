import { Injectable, Inject } from '@nestjs/common';
import { User } from '../../domain/models/user.entity';
import type { UserRepositoryPort } from '../../domain/ports/user.repository.port';

@Injectable()
export class GetUsersUseCase {
  constructor(
    @Inject('UserRepositoryPort')
    private readonly userRepository: UserRepositoryPort,
  ) {}

  public async execute(): Promise<User[]> {
    return await this.userRepository.findAll();
  }
}
