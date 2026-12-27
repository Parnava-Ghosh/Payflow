import { LogOut, X } from "lucide-react";
import { useEffect } from "react";
import NavItem from "./NavItem";
import { primaryNav, settingsItem } from "./nav";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

function Brand() {
  return (
    <div>
      <p className="text-2xl font-bold tracking-tight text-blue-600">
        paytm<span className="text-slate-900">.</span>
      </p>
      <p className="mt-1 text-[11px] font-medium tracking-[0.16em] text-slate-400">
        YOUR DIGITAL WALLET
      </p>
    </div>
  );
}


function SidebarBody({ onItemClick }) {
  const { logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/login");
  }

  return (
    <>
      <Brand />

      <nav className="mt-10 flex-1 space-y-1 overflow-y-auto">
        {primaryNav.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label}
            active={item.id === "dashboard"}
            onClick={onItemClick}
          />
        ))}

        <div className="pt-3">
          <NavItem
            icon={settingsItem.icon}
            label={settingsItem.label}
            onClick={onItemClick}
          />
        </div>
      </nav>

      <button
        type="button"
        onClick={handleLogout}
        className="mt-4 flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-red-700"
      >
        <LogOut size={20} />
        <span>Logout</span>
      </button>
    </>
  );
}


export default function Sidebar() {
  return (
    <aside className="fixed inset-y-0 left-0 hidden w-64 flex-col border-r border-slate-200 bg-white px-4 py-6 lg:flex">
      <SidebarBody />
    </aside>
  );
}

export function MobileDrawer({ open, onClose }) {
  useEffect(() => {
    if (!open) {
      return undefined;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open, onClose]);

  return (
    <div
      inert={open ? undefined : true}
      aria-hidden={open ? undefined : true}
      className={`fixed inset-0 z-40 overflow-hidden lg:hidden ${open ? "" : "pointer-events-none"}`}
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className={`absolute inset-0 bg-slate-900/40 transition-opacity ${
          open ? "opacity-100" : "opacity-0"
        }`}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Main menu"
        className={`relative flex h-full w-[min(100%,18rem)] flex-col bg-white px-4 py-6 shadow-xl transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="absolute right-4 top-6 cursor-pointer rounded-full p-2 text-slate-500 hover:bg-slate-100"
        >
          <X size={18} />
        </button>
        <SidebarBody onItemClick={onClose} />
      </aside>
    </div>
  );
}

export function BottomNav() {
  return (
    <nav
      aria-label="Primary"
      className="fixed inset-x-0 bottom-0 z-30 border-t border-slate-200 bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur lg:hidden"
    >
      <div className="mx-auto flex max-w-lg items-stretch">
        {primaryNav.map((item) => (
          <NavItem
            key={item.id}
            icon={item.icon}
            label={item.label === "Send Money" ? "Send" : item.label}
            active={item.id === "dashboard"}
            variant="bar"
          />
        ))}
      </div>
    </nav>
  );
}
