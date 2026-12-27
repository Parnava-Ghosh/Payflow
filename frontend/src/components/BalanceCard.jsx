import { Eye, EyeOff, Plus, Send, Wallet } from "lucide-react";

const BALANCE = "24,850.00";

export default function BalanceCard({ visible, onToggle, highlight }) {
  return (
    <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white shadow-xl shadow-blue-200/80 sm:p-10">
      <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-white/10" />
      <div className="pointer-events-none absolute -bottom-24 -left-10 h-52 w-52 rounded-full bg-indigo-400/20" />

      <div className="relative flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <Wallet size={22} />
            <p className="text-sm text-blue-100">Total Wallet Balance</p>
            <button
              type="button"
              onClick={onToggle}
              aria-label={visible ? "Hide balance" : "Show balance"}
              aria-pressed={!visible}
              className="cursor-pointer rounded-full p-1.5 hover:bg-white/10"
            >
              {visible ? <Eye size={18} /> : <EyeOff size={18} />}
            </button>
          </div>

          <h1 className="mt-5 text-3xl font-bold tracking-tight tabular-nums sm:text-5xl">
            {visible ? `₹ ${BALANCE}` : "₹ ••••••"}
          </h1>
          <p className="mt-3 text-sm text-blue-100">Available balance</p>

          <div className="mt-8 flex gap-3">
            <button
              type="button"
              className="inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-white px-3 py-3 text-sm font-semibold text-blue-700 transition hover:bg-blue-50 sm:px-5"
            >
              <Send size={18} />
              Send Money
            </button>
            <button
              type="button"
              className="inline-flex min-w-0 flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl border border-white/40 px-3 py-3 text-sm font-semibold transition hover:bg-white/10 sm:px-5"
            >
              <Plus size={18} />
              Add Money
            </button>
          </div>
        </div>

        {highlight ? (
          <div className="hidden rounded-2xl bg-white/10 px-4 py-4 ring-1 ring-white/15 md:block md:max-w-xs">
            <p className="text-xs font-medium text-blue-100">Latest activity</p>
            <p className="mt-2 truncate font-semibold">{highlight.name}</p>
            <p className="mt-1 text-sm text-blue-100">
              {highlight.type} · {highlight.date}
            </p>
            <p className="mt-3 text-lg font-bold tabular-nums">
              {visible
                ? `${highlight.type === "Sent" ? "-" : "+"}₹${highlight.amount.toLocaleString("en-IN")}`
                : "₹ ••••"}
            </p>
          </div>
        ) : null}
      </div>
    </section>
  );
}
