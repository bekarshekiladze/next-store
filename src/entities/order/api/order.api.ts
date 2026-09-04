"use server";

import { getErrorMessage } from "@/shared/utils";
import { db, getAdminUser, getAuthUser } from "@/shared/utils/server";

export const fetchUserOrders = async () => {
  const user = await getAuthUser();
  if (!user) {
    throw new Error("You must be logged in as an admin to access this route");
  }

  const orders = await db.order.findMany({
    where: {
      clerkId: user.id,
      isPaid: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

  return orders;
};

export const fetchAdminOrders = async () => {
  const user = await getAdminUser();
  if (!user) {
    throw new Error("You must be logged in as an admin to access this route");
  }

  const orders = await db.order.findMany({
    where: {
      isPaid: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });
  return orders;
};
