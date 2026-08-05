"use client";

import { useActionState } from "react";

import { loginAction, type LoginState } from "@/app/actions/auth";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const initial: LoginState = {};

type LoginFormProps = {
  errorFromQuery?: string;
};

export function LoginForm({ errorFromQuery }: LoginFormProps) {
  const [state, formAction, pending] = useActionState(loginAction, initial);

  const error =
    state.error ??
    (errorFromQuery === "forbidden"
      ? "Accès réservé au compte administrateur Himba."
      : undefined);

  return (
    <form action={formAction} className="space-y-4">
      {error ? (
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      ) : null}
      <div className="space-y-2">
        <Label htmlFor="login">Email ou pseudo</Label>
        <Input
          id="login"
          name="login"
          type="text"
          autoComplete="username"
          required
          disabled={pending}
        />
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Mot de passe</Label>
        <Input
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          required
          disabled={pending}
        />
      </div>
      <Button type="submit" className="w-full" disabled={pending}>
        {pending ? "Connexion…" : "Se connecter"}
      </Button>
    </form>
  );
}
