import { History, Send, Settings, Users, Wallet } from "lucide-react";

export const primaryNav = [
  { id: "dashboard", label: "Dashboard", icon: Wallet },
  { id: "send", label: "Send Money", icon: Send },
  { id: "transactions", label: "Transactions", icon: History },
  { id: "contacts", label: "Contacts", icon: Users },
];

export const settingsItem = {
  id: "settings",
  label: "Settings",
  icon: Settings,
};
