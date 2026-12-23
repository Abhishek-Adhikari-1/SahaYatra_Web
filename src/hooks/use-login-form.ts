"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { loginSchema, type LoginFormValues } from "@/schemas/auth/login.schema";
import { login } from "@/services/auth/login";

export function useLoginForm() {
  const [signedInEmail, setSignedInEmail] = useState<string>();
  const {
    register,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = handleSubmit(async (values) => {
    try {
      const result = await login(values);
      if (!result.session) {
        setError("root.server", { message: result.error });
        return;
      }
      reset();
      setSignedInEmail(result.session.user.email);
    } catch {
      setError("root.server", {
        message: "Could not reach the sign-in service. Please try again.",
      });
    }
  });

  return { register, errors, onSubmit, isSubmitting, signedInEmail };
}
