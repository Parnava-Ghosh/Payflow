import { useState } from "react";
import BalanceCard from "../components/BalanceCard";
import Header from "../components/Header";
import QuickActions from "../components/QuickActions";
import Sidebar, { BottomNav, MobileDrawer } from "../components/Sidebar";
import TransactionList from "../components/TransactionList";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const transactions = [
  {
    name: "Rahul Sharma",
    type: "Sent",
    date: "Today, 10:30 AM",
    amount: 1200,
    status: "Completed",
  },
  {
    name: "Priya Das",
    type: "Received",
    date: "Yesterday, 4:15 PM",
    amount: 2500,
    status: "Completed",
  },
  {
    name: "Amit Kumar",
    type: "Sent",
    date: "Yesterday, 11:20 AM",
    amount: 500,
    status: "Completed",
  },
];

function greetingFor(date) {
  const hour = date.getHours();

  if (hour < 12) {
    return "Good morning";
  }

  if (hour < 17) {
    return "Good afternoon";
  }

  return "Good evening";
}

export default function Dashboard() {
  const [showBalance, setShowBalance] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const {logout} = useAuth();
  const navigate = useNavigate();

  function handleLogout(){
    logout();
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Sidebar />
      {menuOpen ? (
        <MobileDrawer open onClose={() => setMenuOpen(false)} />
      ) : null}

      <main className="lg:ml-64">
        <Header
          menuOpen={menuOpen}
          onMenuClick={() => setMenuOpen(true)}
        />

        <div className="mx-auto max-w-7xl space-y-6 px-4 py-6 pb-28 sm:space-y-8 sm:px-8 sm:py-8 lg:pb-8">
          <section>
            <h2 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
              {greetingFor(new Date())}, Parnava
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Here&apos;s what&apos;s happening with your wallet.
            </p>
          </section>

          <BalanceCard
            visible={showBalance}
            onToggle={() => setShowBalance((current) => !current)}
            highlight={transactions[0]}
          />

          <QuickActions />
          <TransactionList transactions={transactions} />
        </div>
      </main>

      <BottomNav />
    </div>
  );
}
