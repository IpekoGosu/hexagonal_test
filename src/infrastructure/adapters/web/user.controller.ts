import { Controller, Get, Post, Body, Patch, Param } from '@nestjs/common';
import { CreateUserUseCase } from '../../../application/use-cases/create-user.use-case';
import { GetUsersUseCase } from '../../../application/use-cases/get-users.use-case';
import { UpdateUserEmailUseCase } from '../../../application/use-cases/update-user-email.use-case';

class CreateUserDto {
  public readonly name!: string;
  public readonly email!: string;
}

class UpdateEmailDto {
  public readonly email!: string;
}

@Controller('users')
export class UserController {
  constructor(
    private readonly createUserUseCase: CreateUserUseCase,
    private readonly getUsersUseCase: GetUsersUseCase,
    private readonly updateUserEmailUseCase: UpdateUserEmailUseCase,
  ) {}

  @Post()
  public async createUser(@Body() createUserDto: CreateUserDto) {
    // Returning domain entities directly is often avoided in strict hexagonal
    // to prevent leaking domain structures. But for simplicity, we map it here.
    const user = await this.createUserUseCase.execute({
      name: createUserDto.name,
      email: createUserDto.email,
    });
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      isActive: user.isActive,
    };
  }

  @Get()
  public async getUsers() {
    const users = await this.getUsersUseCase.execute();
    return users.map((user) => ({
      id: user.id,
      name: user.name,
      email: user.email,
      isActive: user.isActive,
    }));
  }

  @Patch(':id/email')
  public async updateEmail(
    @Param('id') id: string,
    @Body() updateEmailDto: UpdateEmailDto,
  ) {
    const user = await this.updateUserEmailUseCase.execute({
      userId: id,
      newEmail: updateEmailDto.email,
    });
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      isActive: user.isActive,
    };
  }
}
