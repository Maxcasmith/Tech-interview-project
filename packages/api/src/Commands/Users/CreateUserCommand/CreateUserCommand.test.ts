import { UserFactory } from "@entities/User/UserFactory";
import type { UserRepositoryInterface } from "@repositories/UserRepository/UserRepository";
import { CreateUserCommand, type CreateUserCommandDTO } from "./CreateUserCommand";

describe('CreateUserCommand', () => {
  it('Should create a user', async () => {
    const mockUser = UserFactory.createUserForTest(); 

    const mockUserRepository: UserRepositoryInterface = {
      list: vi.fn(),
      create: vi.fn().mockResolvedValue(mockUser)
    }

    const dto: CreateUserCommandDTO = {
      firstName: mockUser.firstName,
      lastName: mockUser.lastName,
      mobile: mockUser.mobile,
      email: mockUser.email,
      address: mockUser.address
    }

    const command = new CreateUserCommand(mockUserRepository, dto)
    const result = await command.run();

    expect(result).toEqual(mockUser)
  })
})
