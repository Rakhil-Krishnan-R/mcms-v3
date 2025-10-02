import { useState } from "react";
import { api } from "../../services";
import { useAuth } from "../../state/auth.store";

export default function AdminLogin(){
  const setAuth = useAuth(s=>s.setAuth);
  const [email,setEmail]=useState(""); const [password,setPassword]=useState(""); const [busy,setBusy]=useState(false);

  const onSubmit = async (e:React.FormEvent)=>{ e.preventDefault(); setBusy(true);
    try{ const res = await api.loginAdmin(email,password); setAuth(res.token,"admin",res.user); window.location.href="/admin"; }
    catch(e:any){ alert(e.message||"Login failed"); } finally{ setBusy(false); }
  };

  return (
    <main className="min-h-screen grid place-items-center bg-neutral-50 p-6">
      <form onSubmit={onSubmit} className="w-full max-w-sm bg-white border rounded-xl p-6 shadow-sm">
        <h1 className="text-xl font-semibold">Admin Login</h1>
        <input className="mt-4 w-full border rounded-lg p-2" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="mt-2 w-full border rounded-lg p-2" type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} />
        <button disabled={busy} className="mt-4 w-full rounded-xl bg-[#0A66C2] text-white py-2">{busy?"Signing in…":"Sign In"}</button>
      </form>
    </main>
  );
}
