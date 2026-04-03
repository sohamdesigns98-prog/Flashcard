function AppShell({ children }) {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#f6f6f3_0%,_#f2f3ef_100%)] text-slate-900">
      <div className="pointer-events-none fixed inset-x-0 top-0 h-72 bg-[radial-gradient(circle_at_top,_rgba(199,244,100,0.18),_transparent_55%)]" />
      <main className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-10">
        {children}
      </main>
    </div>
  )
}

export default AppShell
