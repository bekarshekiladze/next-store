"use client";

import React, { ReactNode, useEffect } from "react";
import { useFormState } from "react-dom";
import { useToast } from "@/shared/ui/use-toast";

type ActionFunction = (
  prevState: any,
  formData: FormData,
) => Promise<{ message: string }>;

type FormContainerProps = {
  action: ActionFunction;
  children: ReactNode;
};

const initialState = {
  message: "",
};

export const FormContainer = ({ action, children }: FormContainerProps) => {
  const [state, formAction] = useFormState(action, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
      toast({ description: state.message });
    }
  }, [state.message, toast]);

  console.log({ state, formAction });

  return <form action={formAction}>{children}</form>;
};
