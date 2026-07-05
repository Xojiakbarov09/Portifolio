export default function Loading() {
  return (
    <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-white dark:bg-[#0a0e1a]">
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-primary-600/20" />
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary-600 animate-spin" />
      </div>
      <p className="text-sm font-medium text-primary-600 dark:text-primary-400 tracking-wide">
        Loading...
      </p>
    </div>
  );
}
