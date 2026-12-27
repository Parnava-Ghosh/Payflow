import { Bell, Menu } from "lucide-react";

export default function Header({ menuOpen, onMenuClick }) {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-200 bg-white/90 px-4 backdrop-blur-md sm:h-20 sm:px-8">
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          className="cursor-pointer rounded-xl p-2 text-slate-700 hover:bg-slate-100 lg:hidden"
        >
          <Menu size={22} />
        </button>

        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-slate-900">
            Dashboard
          </h2>
          <p className="text-xs text-slate-400">Welcome back!</p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <button
          type="button"
          aria-label="Notifications"
          className="relative cursor-pointer rounded-full bg-slate-100 p-2.5 text-slate-700 hover:bg-slate-200"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-blue-600 ring-2 ring-slate-100" />
        </button>

        <div
          aria-hidden="true"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-600"
        >
          P
        </div>
      </div>
    </header>
  );
}
