import { auth, currentUser } from "@clerk/nextjs/server";

export const getAuthUser = async () => await currentUser();

export const getAdminUser = async () => {
  const { sessionClaims } = auth();
  const user = await getAuthUser();

  if (!user || sessionClaims?.metadata?.role !== "admin") {
    return null;
  }

  return user;
};
