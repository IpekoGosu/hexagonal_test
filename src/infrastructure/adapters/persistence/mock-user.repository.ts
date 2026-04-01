import { Injectable } from '@nestjs/common';
import { User } from '../../../domain/models/user.entity';
import type { UserRepositoryPort } from '../../../domain/ports/user.repository.port';

@Injectable()
export class MockUserRepository implements UserRepositoryPort {
  private readonly users: Map<string, User> = new Map();

  public save(user: User): Promise<User> {
    this.users.set(user.id, user);
    return Promise.resolve(user);
  }

  public findById(id: string): Promise<User | null> {
    const user = this.users.get(id);
    if (user === undefined) {
      return Promise.resolve(null);
    }
    return Promise.resolve(user);
  }

  public findAll(): Promise<User[]> {
    return Promise.resolve(Array.from(this.users.values()));
  }
}
