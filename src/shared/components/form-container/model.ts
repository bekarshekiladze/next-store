export type FormActionState = {
  message?: string;
  formErrors?: string[];
  fieldErrors?: Record<string, string[] | undefined>;
};

export type FormAction<State extends FormActionState = FormActionState> = (
  prevState: Awaited<State>,
  formData: FormData,
) => State | Promise<State>;
