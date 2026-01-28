import type { UserRepositoryInterface } from "@repositories/UserRepository/UserRepository";
import type { Command } from "@commands/Command";
import { User } from "@entities/User/User";

export interface ListUsersCommandDTO {
  maximum?: number;
}

export class ListUsersCommand implements Command<User[]> {

  private readonly _userRepository: UserRepositoryInterface;
  private readonly _maximum: number | undefined;

  constructor(userRepository:UserRepositoryInterface, dto: ListUsersCommandDTO) {
    this._userRepository = userRepository;
    this._maximum = dto.maximum;
  }
  
  async run() {
    const dto = { 
      maximum: this._maximum
    }

    const users = await this._userRepository.list(dto)
    return users;
  }
}
