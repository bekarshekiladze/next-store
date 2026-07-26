"use server";

export const createProductAction = (formData: FormData) => {
  const name = formData.get("name") as string;
  console.log(name);
};
