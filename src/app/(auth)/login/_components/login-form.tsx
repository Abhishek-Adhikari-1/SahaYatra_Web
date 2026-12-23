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
    <FieldTrace targets={Object.keys(errors)} className="px-8 sm:px-10">
      <form noValidate method="post" onSubmit={onSubmit} className="grid gap-6">
        <Field invalid={!!errors.email} className="gap-2">
          <FieldLabel htmlFor="email">Email address</FieldLabel>
          <FieldControl
            {...register("email")}
            id="email"
            type="email"
            className="h-11"
            placeholder="you@school.edu"
            autoComplete="username"
            required
            data-trace-target="email"
          />

          <FieldError match={!!errors.email} role="alert">
            {errors.email?.message}
          </FieldError>
        </Field>

        <Field invalid={!!errors.password} className="gap-2">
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

        <SmoothButton
          type="submit"
          data-trace-origin=""
          variant="candy"
          color="neutral"
          size="lg"
          className="h-12 w-full font-semibold"
        >
          Sign in
        </SmoothButton>
      </form>
    </FieldTrace>
  );
}
