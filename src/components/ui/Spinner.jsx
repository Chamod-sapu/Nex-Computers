export default function Spinner({ size = "md", className = "" }) {
  const sizes = { sm: "w-4 h-4", md: "w-8 h-8", lg: "w-12 h-12" };
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizes[size]} border-2 border-primary/20 border-t-primary rounded-full animate-spin`}
        style={{ boxShadow: "0 0 10px rgba(173,198,255,0.3)" }}
      />
    </div>
  );
}
