export default function Landing(){
  return (
    <main className="min-h-screen flex flex-col">
      <header className="border-b">
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-9 w-9 bg-[#0A66C2] text-white font-bold grid place-items-center rounded-md">M</div>
            <div>
              <h1 className="font-extrabold text-[#0A66C2]">MCMS — BLACKSTONE EDITION</h1>
              <p className="text-xs text-neutral-500 -mt-1">Moot Court Management Suite</p>
            </div>
          </div>
          <nav className="text-sm text-neutral-600 flex gap-4">
            <a href="/admin/login" className="hover:text-[#0A66C2]">Admin</a>
            <a href="/judge/login" className="hover:text-[#0A66C2]">Judge</a>
            <a href="/manager/login" className="hover:text-[#0A66C2]">Court Manager</a>
          </nav>
        </div>
      </header>

      <section className="flex-1 grid place-items-center bg-neutral-50">
        <div className="text-center p-8">
          <h2 className="text-3xl font-bold">Run your tournament like a pro.</h2>
          <p className="mt-2 text-neutral-600">LinkedIn-style UI for Admins, Judges, and Court Managers.</p>
          <div className="mt-6 flex gap-3 justify-center">
            <a href="/admin/login" className="px-5 py-2 rounded-xl bg-[#0A66C2] text-white">Admin Portal</a>
            <a href="/judge/login" className="px-5 py-2 rounded-xl border">Judge Portal</a>
            <a href="/manager/login" className="px-5 py-2 rounded-xl border">Manager Portal</a>
          </div>
        </div>
      </section>

      <footer className="border-t">
        <div className="max-w-6xl mx-auto p-4 text-sm text-neutral-500">
          © {new Date().getFullYear()} VKT Krishnadas Unni. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
