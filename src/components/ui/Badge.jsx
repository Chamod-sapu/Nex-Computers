const badgeStyles = {
  sale: "bg-tertiary-container text-on-tertiary-container",
  new: "bg-green-500/20 text-green-400 border border-green-500/30",
  used: "bg-yellow-500/20 text-yellow-400 border border-yellow-500/30",
  gaming: "bg-purple-500/20 text-purple-400 border border-purple-500/30",
  instock: "bg-green-500/10 text-green-400",
  outofstock: "bg-red-500/10 text-red-400",
};

export default function Badge({ type = "sale", children, className = "" }) {
  return (
    <span
      className={`text-[10px] font-headline font-bold px-2 py-0.5 uppercase tracking-wider ${badgeStyles[type] || badgeStyles.sale} ${className}`}
    >
      {children}
    </span>
  );
}
