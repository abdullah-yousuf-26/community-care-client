export default function MemberLoading() {
  return (
    <main className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
      <p role="status" className="flex items-center gap-3 text-base-content/80">
        <span className="loading loading-spinner loading-sm" aria-hidden="true" />
        Checking your session…
      </p>
    </main>
  );
}
