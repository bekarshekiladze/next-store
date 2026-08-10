import { ZodSchema } from "zod";

type ValidationResult<T> =
  | { success: true; data: T }
  | {
      success: false;
      fieldErrors: Record<string, string[] | undefined>;
      formErrors: string[];
    };

export function validateWithZodSchema<T>(
  schema: ZodSchema<T>,
  rawData: unknown,
): ValidationResult<T> {
  const result = schema.safeParse(rawData);
  if (!result.success) {
    const { fieldErrors, formErrors } = result.error.flatten();
    return { success: false, fieldErrors, formErrors };
  }
  return { success: true, data: result.data };
}
