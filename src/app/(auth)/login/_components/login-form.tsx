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
  const { register, errors, onSubmit, isSubmitting, signedInEmail } =
    useLoginForm();

  if (signedInEmail) {
    return (
      <div role="status" className="px-5 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight">Signed in</h1>
        <p className="mt-1 break-all text-sm text-muted-foreground">
          {signedInEmail}
        </p>
      </div>
    );
  }

  return (
    <>
      <header className="px-5 pb-5">
        <h1 className="text-2xl font-semibold tracking-tight">Sign in</h1>
        <p className="mt-1 text-sm leading-5 text-muted-foreground">
          Use the email and password you used to sign up.
        </p>
      </header>
      <FieldTrace
        targets={Object.keys(errors).filter((key) => key !== "root")}
        marker="chevron"
        className="px-0"
      >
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
              readOnly={isSubmitting}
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
              readOnly={isSubmitting}
              required
              data-trace-target="password"
            />

            <FieldError match={!!errors.password} role="alert">
              {errors.password?.message}
            </FieldError>
          </Field>

          <div className="rounded-b-2xl border-t bg-muted/40 p-5">
            {errors.root?.server && (
              <p role="alert" className="mb-3 text-sm text-destructive">
                {errors.root.server.message}
              </p>
            )}
            <SmoothButton
              type="submit"
              loading={isSubmitting}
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
    </>
  );
}
