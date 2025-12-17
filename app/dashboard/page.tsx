import { createClient } from "@/utils/supabase/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const supabase = await createClient();

  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();

  if (error || !user) redirect("/login");

  const { data: announcements } = await supabase
    .from("announcements")
    .select("id, title, content, created_at")
    .order("created_at", { ascending: false });

  async function logoutAction() {
    "use server";
    const supabase = await createClient();
    await supabase.auth.signOut();
    redirect("/login");
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <h1 className="text-3xl font-bold">Dashboard</h1>
          <p className="text-slate-300">
            Logged in as <span className="font-semibold text-white">{user.email}</span>
          </p>
        </div>

        <form action={logoutAction}>
          <button className="rounded-lg border border-white/10 bg-white/5 px-4 py-2 font-semibold text-slate-200 hover:bg-white/10">
            Logout
          </button>
        </form>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-semibold">Announcements</h2>

        <div className="space-y-3">
          {(announcements || []).map((a) => (
            <div key={a.id} className="rounded-xl border border-white/10 bg-white/5 p-4">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold">{a.title}</h3>
                <span className="text-xs text-slate-400">
                  {new Date(a.created_at).toLocaleString("id-ID")}
                </span>
              </div>
              <p className="mt-2 text-slate-300">{a.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
