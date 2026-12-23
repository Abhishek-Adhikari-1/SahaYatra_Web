"use client";

import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import {
  FieldControl,
  type FieldControlProps,
} from "@/components/smoothui/field";

export function PasswordInput(props: Omit<FieldControlProps, "type">) {
  const [visible, setVisible] = useState(false);
  const Icon = visible ? EyeOff : Eye;

  return (
    <div className="relative">
      <FieldControl
        {...props}
        type={visible ? "text" : "password"}
        className="h-10 pr-12"
      />

      <button
        type="button"
        data-scan-skip-hide
        aria-label={visible ? "Hide password" : "Show password"}
        onClick={() => setVisible((current) => !current)}
        className="absolute inset-y-0 right-0 grid w-10 cursor-pointer place-items-center rounded-lg text-muted-foreground hover:text-foreground focus-visible:outline-ring"
      >
        <Icon size={18} aria-hidden />
      </button>
    </div>
  );
}
