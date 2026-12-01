
import Link from "next/link";
import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md space-y-6">
        <h1 className="text-3xl font-bold">Welcome back</h1>

        <LoginForm />

        <p className="text-center text-sm text-gray-500">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-amber-600 hover:underline"
          >
            Create one
          </Link>
        </p>
      </section>
    </main>
  );
}
