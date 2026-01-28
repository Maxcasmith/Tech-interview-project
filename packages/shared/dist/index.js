import z from "zod";
const UserSchema = z.object({
    firstName: z.string().min(3).max(20),
    lastName: z.string().min(3).max(20),
    mobile: z.string().min(11).max(11),
    email: z.string().email(),
    address: z.string()
});
export { UserSchema };
