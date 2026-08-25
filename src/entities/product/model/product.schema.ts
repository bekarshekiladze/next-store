import z from "zod";

const MIN_NAME_CHARACTERS = 4;
const MAX_NAME_CHARACTERS = 50;

const MIN_PRICE = 5;

const MIN_WORDS = 10;
const MAX_WORDS = 1000;

export const productSchema = z.object({
  name: z
    .string()
    .min(MIN_NAME_CHARACTERS, {
      message: `name must be at least ${MIN_NAME_CHARACTERS} characters`,
    })
    .max(MAX_NAME_CHARACTERS, {
      message: `name must be less than ${MAX_NAME_CHARACTERS} characters`,
    }),
  company: z.string(),
  price: z.coerce
    .number()
    .int()
    .min(MIN_PRICE, { message: `price must be minimum ${MIN_PRICE}` }),

  description: z.string().refine(
    (description) => {
      const wordCount = description.trim().split(" ").length;
      return wordCount >= MIN_WORDS && wordCount <= MAX_WORDS;
    },
    {
      message: `description must be between ${MIN_WORDS} and ${MAX_WORDS} words`,
    },
  ),
  featured: z.coerce.boolean(),
});

export const imageSchema = z.object({
  image: validateImageFile(),
});

function validateImageFile() {
  const maxUploadSize = 1024 * 1024;
  const acceptedFileTypes = ["image/"];
  return z
    .instanceof(File)
    .refine((file) => {
      return !file || file.size <= maxUploadSize;
    }, `File size must be equal or less than ${maxUploadSize} bytes.`)
    .refine((file) => {
      return (
        !file || acceptedFileTypes.some((type) => file.type.startsWith(type))
      );
    }, "File must be an image");
}
