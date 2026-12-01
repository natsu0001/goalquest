
import Link from "next/link";
import RegisterForm from "@/components/auth/register-form";

export default function RegisterPage() {
  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <section className="w-full max-w-md space-y-6">
        <h1 className="text-3xl font-bold">Create your account</h1>

        <p className="text-sm text-gray-500">
          Start organizing your tasks with TaskFlow.
        </p>

        <RegisterForm />

        <p className="text-center text-sm text-gray-500">
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-amber-600 hover:underline"
          >
            Sign in
          </Link>
        </p>
      </section>
    </main>
  );
}
