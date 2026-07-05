export default function AnimatedBlobs() {
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-primary-400/30 dark:bg-primary-600/20 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-32 h-96 w-96 rounded-full bg-sky-300/30 dark:bg-sky-600/10 blur-3xl animate-blob-slow" />
      <div className="absolute bottom-0 left-1/4 h-96 w-96 rounded-full bg-primary-300/20 dark:bg-primary-500/10 blur-3xl animate-blob" />
    </div>
  );
}
