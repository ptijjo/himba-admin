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
    <div className="flex min-h-dvh flex-1 items-center justify-center px-4 py-12">
      <Card className="w-full max-w-sm border-border shadow-none">
        <CardHeader className="space-y-1">
          <CardTitle className="text-xl font-semibold">Himba Admin</CardTitle>
          <CardDescription>
            Connexion réservée au compte administrateur.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <LoginForm errorFromQuery={error} />
        </CardContent>
      </Card>
    </div>
  );
}
