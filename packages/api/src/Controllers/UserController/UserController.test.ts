import request from "supertest";
import app from '../../app'
import { UserFactory } from "@/Entities/User/UserFactory";
import fs from 'fs/promises';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'db', 'Users.json');

async function resetDatabase() {
  await fs.mkdir(path.dirname(DB_PATH), { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify([], null, 2), 'utf-8');
}

describe('/GET UserController list', () => {

  beforeEach(async () => {
    await resetDatabase()
  })

  afterAll(async () => {
    await resetDatabase()
  })

  it('Should respond with correct user data', async () => {
    vi.spyOn(crypto, 'randomUUID').mockReturnValue('123-123-123-123-123')

    // Seeding with User
    const testUser = UserFactory.createUserForTest();
    await fs.writeFile(DB_PATH, JSON.stringify([testUser.present()], null, 2), 'utf-8');

    const res = await request(app)
      .get('/api/users')
      .expect(200);

    const expectatedResponse = {
      users: [
        (UserFactory.createUserForTest()).present()
      ]
    }

    expect(res.body).toEqual(expectatedResponse)

    vi.clearAllMocks()
  })
})
