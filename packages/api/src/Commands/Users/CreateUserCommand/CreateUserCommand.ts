import type { Command } from "@commands/Command";
import type { UserRepositoryInterface } from "@repositories/UserRepository/UserRepository";
import { User, type UserInterface } from "@entities/User/User";
import { UserFactory } from "@entities/User/UserFactory";

export interface CreateUserCommandDTO {
  firstName: string;
  lastName: string;
  mobile: string;
  email: string;
  address: string;
}

export class CreateUserCommand implements Command<User> {

  private readonly _repository: UserRepositoryInterface;

  private readonly _firstName: string;
  private readonly _lastName: string;
  private readonly _mobile: string;
  private readonly _email: string;
  private readonly _address: string;

  constructor(
    repository: UserRepositoryInterface,
    dto: CreateUserCommandDTO
  ) {
    this._repository = repository;
    this._firstName = dto.firstName;
    this._lastName = dto.lastName;
    this._mobile = dto.mobile;
    this._email = dto.email;
    this._address = dto.address;
  }

  async run() {
    const dto: UserInterface = {
      firstName: this._firstName,
      lastName: this._lastName,
      email: this._email,
      address: this._address,
      mobile: this._mobile,
    }

    const user = UserFactory.create(dto)
    const res = await this._repository.create(user)
    return res;
  }
}
