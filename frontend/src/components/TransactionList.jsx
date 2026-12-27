import { ArrowDownLeft, ArrowUpRight, Search } from "lucide-react";
import { useMemo, useState } from "react";
import SectionHeading from "./SectionHeading";

function formatAmount(transaction) {
  const sign = transaction.type === "Sent" ? "-" : "+";
  const amount = transaction.amount.toLocaleString("en-IN");
  return `${sign}₹${amount}`;
}

export default function TransactionList({ transactions }) {
  const [query, setQuery] = useState("");

  const visibleTransactions = useMemo(() => {
    const needle = query.trim().toLowerCase();
    if (!needle) {
      return transactions;
    }

    return transactions.filter((transaction) =>
      transaction.name.toLowerCase().includes(needle),
    );
  }, [query, transactions]);

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-7">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <SectionHeading
          title="Recent Transactions"
          subtitle="Your latest wallet activity"
        />
        <button
          type="button"
          className="hidden cursor-pointer text-sm font-semibold text-blue-600 hover:text-blue-700 sm:inline"
        >
          View all
        </button>
      </div>

      <label className="relative mt-5 block">
        <span className="sr-only">Search transactions</span>
        <Search
          size={16}
          className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search by name"
          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:ring-4 focus:ring-blue-500/10"
        />
      </label>

      {visibleTransactions.length === 0 ? (
        <p className="mt-5 rounded-xl bg-slate-50 px-4 py-8 text-center text-sm text-slate-500">
          No transactions match “{query.trim()}”.
        </p>
      ) : (
        <ul className="mt-2 divide-y divide-slate-100">
          {visibleTransactions.map((transaction) => {
            const sent = transaction.type === "Sent";

            return (
              <li
                key={`${transaction.name}-${transaction.date}`}
                className="flex items-center justify-between gap-3 py-4"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`rounded-full p-3 ${
                      sent
                        ? "bg-orange-50 text-orange-600"
                        : "bg-green-50 text-green-600"
                    }`}
                  >
                    {sent ? (
                      <ArrowUpRight size={18} />
                    ) : (
                      <ArrowDownLeft size={18} />
                    )}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                      {transaction.name}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {transaction.type} · {transaction.date}
                    </p>
                  </div>
                </div>

                <div className="shrink-0 text-right">
                  <p
                    className={`text-sm font-bold tabular-nums sm:text-base ${
                      sent ? "text-slate-900" : "text-green-600"
                    }`}
                  >
                    {formatAmount(transaction)}
                  </p>
                  <p className="mt-1 inline-flex rounded-full bg-green-50 px-2 py-0.5 text-[11px] font-medium text-green-700">
                    {transaction.status}
                  </p>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      <button
        type="button"
        className="mt-2 w-full cursor-pointer rounded-xl py-2 text-sm font-semibold text-blue-600 hover:bg-blue-50 sm:hidden"
      >
        View all
      </button>
    </section>
  );
}
