import { cookies } from "next/headers";
import { UserType } from "../_types/user";

//Set session cookie
export const setSession = async (user: UserType) => {
  const cookieStore = await cookies();

  cookieStore.set("session", JSON.stringify(user), {
    httpOnly: true,
    secure: false,
    maxAge: 60 * 60 * 24 * 7, // 7 day
    path: "/",
  });
};

//Get session cookie
export const getSession = async (): Promise<UserType | null> => {
  const cookieStore = await cookies();
  const session = cookieStore.get("session")?.value;
  if (!session) return null;
  const user = JSON.parse(session) as UserType;
  return user;
};

//Delete session cookie
export const deleteSession = async () => {
  const cookieStore = await cookies();
  cookieStore.delete("session");
};
