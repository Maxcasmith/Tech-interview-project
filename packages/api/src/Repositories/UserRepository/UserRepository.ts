import { User } from "@entities/User/User";
import { UserFactory } from "@entities/User/UserFactory";
import type { listDTOInterface, Repository } from "@repositories/Repository";
import fs from 'fs/promises';
import path from 'path';

export interface UserRepositoryInterface extends Repository<User> {}

const DB_PATH = path.join(process.cwd(), 'db', 'Users.json');

async function readUsers(): Promise<User[]> {
  try {
    const data = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    return [];
  }
}

async function writeUsers(users: User[]): Promise<void> {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(users, null, 2), 'utf-8');
}

export class UserRepository implements UserRepositoryInterface {
  async list(blueprints: listDTOInterface) {
    const users = await readUsers();
    
    if (blueprints.maximum) {
      return users.slice(0, blueprints.maximum);
    }
    
    return users;
  }

  async create(blueprints: User) {
    const newUser = (UserFactory.createWithId(blueprints)).present() as User;
    
    const users = await readUsers();
    users.push(newUser);
    await writeUsers(users);
    
    return newUser;
  }

  async store(blueprints: User) {
    const users = await readUsers();
    const index = users.findIndex(u => u.id === blueprints.id);
    
    if (index !== -1) {
      users[index] = blueprints;
    } else {
      users.push(blueprints);
    }
    
    await writeUsers(users);
    return blueprints;
  }
}
