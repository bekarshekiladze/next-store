"use client";

import React, { createContext, ReactNode, useContext, useEffect } from "react";
import { useFormState } from "react-dom";
import { FormActionState, FormAction } from "./model";
import { useToast } from "@/shared/ui/use-toast";
import { cn } from "@/shared/utils";

type FormContainerProps<State extends FormActionState = FormActionState> = {
  action: FormAction<State>;
  initialState?: Awaited<State>;
  children: ReactNode;
  className?: string;
};

const FormStateContext = createContext<FormActionState | null>(null);

export const useFormActionState = () => {
  const state = useContext(FormStateContext);

  if (!state) {
    throw new Error("useFormActionState must be used inside FormContainer");
  }

  return state;
};

export const useFormFieldError = (name: string) => {
  const state = useFormActionState();
  if (!("fieldErrors" in state)) {
    return undefined;
  }

  return state.fieldErrors?.[name]?.[0];
};

export const FormContainer = <State extends FormActionState>({
  action,
  initialState = { message: "" } as Awaited<State>,
  children,
  className,
}: FormContainerProps<State>) => {
  const [state, formAction] = useFormState(action, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({ description: state.message });
    }
  }, [state, toast]);

  return (
    <FormStateContext.Provider value={state}>
      <form action={formAction} className={cn(className)}>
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
