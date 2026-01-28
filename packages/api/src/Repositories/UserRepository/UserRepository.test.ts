import { UserFactory } from "@/Entities/User/UserFactory";
import { UserRepository } from "./UserRepository";
import { User } from "@entities/User/User";
import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db', 'Users.json');

async function resetDatabase() {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify([], null, 2), 'utf-8');
}

describe('UserRepository list tests', () => {

  let repository: UserRepository;

  beforeAll(() => {
    repository = new UserRepository()
  })

  beforeEach(async () => {
    await resetDatabase()
  })

  afterEach(() => {
    vi.resetAllMocks();
  })

  afterAll(async () => {
    await resetDatabase()
  })

  it('Should return a list of users', async () => {
    vi.spyOn(crypto, 'randomUUID').mockReturnValue('123-123-123-123-123');

    const testUser = UserFactory.createUserForTest();
    await fs.writeFile(DB_PATH, JSON.stringify([testUser.present()], null, 2), 'utf-8');

    const expectedResult = [
      (UserFactory.createUserForTest()).present()
    ]

    const users = await repository.list({ maximum: 20 })
    expect(users).toEqual(expectedResult);
  })
})

describe('UserRepository create tests', () => {

  let repository: UserRepository;

  beforeAll(() => {
    repository = new UserRepository()
  })

  beforeEach(async () => {
    await resetDatabase()
  })

  afterEach(() => {
    vi.resetAllMocks();
  })

  afterAll(async () => {
    await resetDatabase()
  })

  it('Should return created user', async () => {

    vi.spyOn(crypto, 'randomUUID').mockReturnValue('123-123-123-123-123');

    const expectedResult = (UserFactory.createUserForTest()).present()

    const dto = new User({
      firstName: 'Test',
      lastName: 'Testerson',
      email: 'test@test.com',
      address: 'Test Avenue',
      mobile: '11111111111'
    }
    )

    const users = await repository.create(dto)
    expect(users).toEqual(expectedResult);
  })
})

