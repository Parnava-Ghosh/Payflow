import { History, Plus, Send, Users } from "lucide-react";
import SectionHeading from "./SectionHeading";

const actions = [
  { label: "Send Money", hint: "Pay a contact", icon: Send },
  { label: "Add Money", hint: "Top up wallet", icon: Plus },
  { label: "Transactions", hint: "See activity", icon: History },
  { label: "Contacts", hint: "People you pay", icon: Users },
];

export default function QuickActions() {
  return (
    <section>
      <SectionHeading title="Quick Actions" />

      <div className="mt-4 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
        {actions.map((action) => {
          const Icon = action.icon;

          return (
            <button
              key={action.label}
              type="button"
              className="flex cursor-pointer flex-col items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 text-left shadow-sm transition hover:border-blue-100 hover:shadow-md sm:p-5"
            >
              <span className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <Icon size={22} />
              </span>
              <span>
                <span className="block text-sm font-semibold text-slate-900">
                  {action.label}
                </span>
                <span className="mt-0.5 block text-xs text-slate-400">
                  {action.hint}
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </section>
  );
}
