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
    <div className="flex min-h-full flex-1 items-center justify-center bg-muted/40 px-4 py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>Himba Admin</CardTitle>
          <CardDescription>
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
