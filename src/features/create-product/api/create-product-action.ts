"use server";

export const createProductAction = async (
  prevState: any,
  formData: FormData,
): Promise<{ message: string }> => {
  const name = formData.get("name") as string;
  console.log(name);

  return { message: "product created" };
};
