import { LoginForm } from "@/components/login-form";

type LoginPageProps = {
  searchParams?: Promise<{
    from?: string | string[];
  }>;
};

export default async function LoginPage({ searchParams }: LoginPageProps) {
  const resolvedSearchParams = await searchParams;
  const from = Array.isArray(resolvedSearchParams?.from)
    ? resolvedSearchParams.from[0]
    : resolvedSearchParams?.from;

  return <LoginForm from={from ?? "/cv"} />;
}
