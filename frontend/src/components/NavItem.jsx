export default function NavItem({
  icon: Icon,
  label,
  active = false,
  variant = "rail",
  onClick,
}) {
  const icon = <Icon size={20} strokeWidth={active ? 2.4 : 2} />;

  if (variant === "bar") {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-current={active ? "page" : undefined}
        className={`flex min-w-0 flex-1 cursor-pointer flex-col items-center gap-1 px-1 py-2 text-[11px] font-medium ${
          active ? "text-blue-600" : "text-slate-500"
        }`}
      >
        {icon}
        <span className="max-w-full truncate">{label}</span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={`flex w-full cursor-pointer items-center gap-3 rounded-xl px-4 py-3 text-left text-sm transition ${
        active
          ? "bg-blue-50 font-semibold text-blue-600"
          : "font-medium text-slate-500 hover:bg-slate-50 hover:text-slate-800"
      }`}
    >
      {icon}
      {label}
    </button>
  );
}
