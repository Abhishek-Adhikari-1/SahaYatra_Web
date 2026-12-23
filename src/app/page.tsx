import { Mail } from "lucide-react";
import FloatInput from "@/components/smoothui/float-input";

export const metadata = {
  title: "Floating input preview | SahaYatra",
  description: "Try the SmoothUI floating label on an email field.",
};

export default function Home() {
  return (
    <main className="grid flex-1 place-items-center px-6 py-12">
      <div className="w-full max-w-sm">
        <p className="text-sm font-medium text-muted-foreground">SmoothUI</p>
        <h1 className="mt-1 mb-8 text-3xl font-semibold tracking-tight">
          Floating input
        </h1>
        <FloatInput
          label="Email address"
          type="email"
          placeholder="adhikaryabhishek209@gmail.com"
          icon={<Mail />}
        />
        <p className="mt-3 text-sm text-muted-foreground">
          Type an email, then click outside to see the label stay up.
        </p>
      </div>
    </main>
  );
}
