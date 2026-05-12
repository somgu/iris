import { Outlet } from "@tanstack/react-router";

export function RootLayout() {
  return (
    <div className="min-h-screen bg-[#fdfcff] text-slate-950">
      <Outlet />
    </div>
  );
}
