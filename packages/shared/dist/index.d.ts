import z from "zod";
declare const UserSchema: z.ZodObject<{
    firstName: z.ZodString;
    lastName: z.ZodString;
    mobile: z.ZodString;
    email: z.ZodString;
    address: z.ZodString;
}, z.core.$strip>;
export { UserSchema };
