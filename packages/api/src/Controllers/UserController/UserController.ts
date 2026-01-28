import type { Request, Response } from 'express'
import {get, post} from "@middleware/Route/Route"
import { UserSchema } from 'shared'; 
import { CreateUserCommand } from '@commands/Users/CreateUserCommand/CreateUserCommand';
import type { UserRepositoryInterface } from '@repositories/UserRepository/UserRepository';
import { ListUsersCommand, type ListUsersCommandDTO } from '@commands/Users/ListUsersCommand/ListUsersCommand';

export class UserController {

  private readonly userRepository: UserRepositoryInterface;

  constructor(
    userRepository: UserRepositoryInterface
  ) {
    this.userRepository = userRepository;
  }
  
  @get('/api/users')
  async list(req:Request, res:Response) {
    try {
      const maximum = 20;

      const dto: ListUsersCommandDTO = {
        maximum: maximum | 20
      }

      const command = new ListUsersCommand(this.userRepository, dto)
      const users = await command.run();

      res.json({users});
    } catch(err) {
      console.error(err);
      throw err;
    }
  }

  @post('/api/users/create')
  async create(req: Request, res:Response) {
    try {
      UserSchema.parse(req.body)

      const command = new CreateUserCommand(this.userRepository, req.body)
      const user = await command.run();

      res.json({user})
    } catch(err) {
      console.error(err);
      throw err
    }
  }

}
