"use client";

import React, { createContext, ReactNode, useContext, useEffect } from "react";
import { useFormState } from "react-dom";
import { useToast } from "@/shared/ui/use-toast";

type FormState = {
  message: string;
  fieldErrors?: Record<string, string[] | undefined>;
  formErrors?: string[];
};

export type ActionFunction = (
  prevState: FormState,
  formData: FormData,
) => Promise<FormState>;

type FormContainerProps = {
  action: ActionFunction;
  children: ReactNode;
};

const initialState: FormState = {
  message: "",
};

const FormStateContext = createContext<FormState>(initialState);

export const useFormFieldError = (name: string) =>
  useContext(FormStateContext).fieldErrors?.[name]?.[0];

export const FormContainer = ({ action, children }: FormContainerProps) => {
  const [state, formAction] = useFormState(action, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({ description: state.message });
    }
  }, [state, toast]);

  return (
    <FormStateContext.Provider value={state}>
      <form action={formAction}>
        {state.formErrors && state.formErrors.length > 0 && (
          <ul className="mb-4 text-destructive text-sm">
            {state.formErrors.map((error) => (
              <li key={error}>{error}</li>
            ))}
          </ul>
        )}
        {children}
      </form>
    </FormStateContext.Provider>
  );
};
