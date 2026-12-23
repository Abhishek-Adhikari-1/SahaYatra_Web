"use client";

import Field, {
  FieldControl,
  FieldError,
  FieldLabel,
} from "@/components/smoothui/field";
import FieldTrace from "@/components/smoothui/field-trace";
import SmoothButton from "@/components/smoothui/smooth-button";
import { useLoginForm } from "@/hooks/use-login-form";
import { PasswordInput } from "./password-input";

export function LoginForm() {
  const { register, errors, onSubmit } = useLoginForm();

  return (
    <FieldTrace targets={Object.keys(errors)} marker="chevron" className="px-0">
      <form noValidate method="post" onSubmit={onSubmit} className="grid gap-5">
        <Field invalid={!!errors.email} className="gap-2 px-5">
          <FieldLabel htmlFor="email">Email address</FieldLabel>
          <FieldControl
            {...register("email")}
            id="email"
            type="email"
            className="h-10"
            placeholder="abhishek@school.edu.np"
            autoComplete="username"
            required
            data-trace-target="email"
          />

          <FieldError match={!!errors.email} role="alert">
            {errors.email?.message}
          </FieldError>
        </Field>

        <Field invalid={!!errors.password} className="gap-2 px-5">
          <FieldLabel htmlFor="password">Password</FieldLabel>
          <PasswordInput
            {...register("password")}
            id="password"
            placeholder="Enter your password"
            autoComplete="current-password"
            required
            data-trace-target="password"
          />

          <FieldError match={!!errors.password} role="alert">
            {errors.password?.message}
          </FieldError>
        </Field>

        <div className="rounded-b-2xl border-t bg-muted/40 p-5">
          <SmoothButton
            type="submit"
            data-trace-origin=""
            variant="candy"
            color="neutral"
            size="lg"
            className="h-10 w-full text-sm font-medium"
          >
            Sign in
          </SmoothButton>
        </div>
      </form>
    </FieldTrace>
  );
}
