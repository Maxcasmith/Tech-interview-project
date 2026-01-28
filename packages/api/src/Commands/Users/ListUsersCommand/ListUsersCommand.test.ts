import { ListUsersCommand, type ListUsersCommandDTO } from "./ListUsersCommand";
import type { UserRepositoryInterface } from "@repositories/UserRepository/UserRepository";
import { User } from "@entities/User/User";

describe('ListUsersCommand', () => {
    it('Should list a default of 20 users', async () => {
      const mockUsers = []
      for (let i = 0; i < 20; i++) {
        mockUsers.push(new User({
          firstName: 'test',
          lastName: 'testerson',
          mobile: '11111111111',
          email: 'test@test.com',
          address: 'test lane'
        }));
      }
    
      const mockUserRepository: UserRepositoryInterface = {
        list: vi.fn().mockResolvedValue(mockUsers),
        create: vi.fn()
      }

      const command = new ListUsersCommand(mockUserRepository, {})
      const result = await command.run();

      expect(result.length).toEqual(20)
    })
})


