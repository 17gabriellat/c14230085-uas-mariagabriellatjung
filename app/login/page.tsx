import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

type PageProps = {
  searchParams?: {
    error?: string;
  };
};


function safeEncode(msg: string) {
  return encodeURIComponent(msg);
}

function safeDecode(value?: string) {
  try {
    return value ? decodeURIComponent(value) : "";
  } catch {
    return "";
  }
}

export async function loginAction(formData: FormData) {
  "use server";

  const email = String(formData.get("email") || "").trim();
  const password = String(formData.get("password") || "");

  if (!email || !password) {
    redirect(`/login?error=${safeEncode("Email dan Password wajib diisi")}`);
  }

  const supabase = await createClient();

  const { error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });

  if (error) {
    redirect(`/login?error=${safeEncode(error.message)}`);
  }

  redirect("/dashboard");
}

export default function LoginPage({ searchParams }: PageProps) {
  const error = safeDecode(searchParams?.error);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">Login</h1>

      {error && (
        <div className="rounded-lg border border-rose-400/30 bg-rose-500/10 px-4 py-3 text-rose-200">
          {error}
        </div>
      )}

      <form
        action={loginAction}
        className="space-y-4 rounded-xl border border-white/10 bg-white/5 p-6"
      >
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
            placeholder="Your password"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-indigo-500 px-4 py-2 font-semibold text-white hover:bg-indigo-400"
        >
          Login
        </button>

        <p className="text-sm text-slate-400">
          Belum punya akun?{" "}
          <a
            className="text-indigo-300 hover:text-indigo-200"
            href="/register"
          >
            Register
          </a>
        </p>
      </form>
    </div>
  );
}

