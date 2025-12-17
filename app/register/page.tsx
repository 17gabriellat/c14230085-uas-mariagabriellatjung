import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

type Props = {
  searchParams?: { error?: string };
};

function safeMessage(msg: string) {
  return encodeURIComponent(msg);
}

export default function RegisterPage({ searchParams }: Props) {
  const error = searchParams?.error ? decodeURIComponent(searchParams.error) : "";

  async function registerAction(formData: FormData) {
    "use server";

    const email = String(formData.get("email") || "").trim();
    const password = String(formData.get("password") || "");

    if (!email || !password) {
      redirect(`/register?error=${safeMessage("Email dan Password wajib diisi.")}`);
    }

    const supabase = await createClient();
    const { error } = await supabase.auth.signUp({ email, password });

    if (error) {
      redirect(`/register?error=${safeMessage(error.message)}`);
    }

    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Register</h1>

      {error ? (
        <div className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-rose-200">
          {error}
        </div>
      ) : null}

      <form action={registerAction} className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-6">
        <div className="space-y-2">
          <label className="text-sm text-slate-300">Email</label>
          <input
            name="email"
            type="email"
            required
            className="w-full rounded-lg bg-slate-900 px-3 py-2 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder="name@company.com"
          />
        </div>

        <div className="space-y-2">
          <label className="text-sm text-slate-300">Password</label>
          <input
            name="password"
            type="password"
            required
            className="w-full rounded-lg bg-slate-900 px-3 py-2 text-white ring-1 ring-white/10 focus:ring-2 focus:ring-indigo-400 outline-none"
            placeholder="Minimal 6 chars"
          />
        </div>

        <button className="w-full rounded-lg bg-indigo-500 px-4 py-2 font-semibold text-white hover:bg-indigo-400">
          Create Account
        </button>

        <p className="text-sm text-slate-400">
          Sudah punya akun?{" "}
          <a className="text-indigo-300 hover:text-indigo-200" href="/login">
            Login
          </a>
        </p>
      </form>
    </div>
  );
}
