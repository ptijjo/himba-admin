import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { LoginForm } from "@/components/auth/login-form";

type LoginPageProps = {
  searchParams: Promise<{ error?: string }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const { error } = await searchParams;

  return (
    <div className="relative flex min-h-dvh flex-1 items-center justify-center overflow-hidden px-4 py-12">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 size-[28rem] -translate-x-1/2 rounded-full bg-ember/30 blur-[100px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute bottom-0 -left-20 size-72 rounded-full bg-[#7C6BFF]/25 blur-[90px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 bottom-10 size-64 rounded-full bg-[#F0B429]/15 blur-[80px]"
      />

      <Card className="himba-glass himba-glow-ember relative z-10 w-full max-w-md border-ember/20">
        <CardHeader className="space-y-3 text-center sm:text-left">
          <div>
            <p className="font-heading text-xs font-bold tracking-[0.25em] text-ember uppercase">
              Himba
            </p>
            <CardTitle className="font-heading mt-1 text-3xl font-bold tracking-tight">
              Admin
            </CardTitle>
          </div>
          <CardDescription className="text-mist">
            Connexion réservée au compte administrateur seedé.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm errorFromQuery={error} />
        </CardContent>
      </Card>
    </div>
  );
}
