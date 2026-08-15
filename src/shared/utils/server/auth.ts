import { currentUser } from "@clerk/nextjs/server";

export const getAuthUser = async () => await currentUser();

export const getAdminUser = async () => {
  const user = await getAuthUser();

  if (!user || user.id !== process.env.ADMIN_USER_ID) {
    return null;
  }
  return user;
};
