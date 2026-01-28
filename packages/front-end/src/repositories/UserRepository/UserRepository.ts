import { UserSchema } from "shared"
import { get, post } from "../../api/functions"
import z from "zod";

const UserListResponseSchema = z.object({
  users: z.array(UserSchema)
})

const UserCreateResponseSchema = z.object({
  user: UserSchema
})

export class UserRepository {
  
  static async list() {
    try {
      const res = await new Promise(async (resolve) => {
        const res = await get('users');
        const json = await res.json();
        resolve(json);
      })
      return UserListResponseSchema.parse(res)
    } catch(err:any) {
      console.error(err.issues)
    }
  }

  static async create(user: {
    firstName: string,
    lastName: string,
    email: string,
    mobile: string,
    address: string
  }) {
    try {
      const res = await new Promise(async (resolve) => {
        const res = await post('users/create', user);
        const json = await res.json();
        resolve(json);
      })
      return UserCreateResponseSchema.parse(res)
    } catch(err:any) {
      console.error(err.issues)
    }
  }
}
