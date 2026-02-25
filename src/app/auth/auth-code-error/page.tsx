import Link from "next/link";

export default function AuthCodeErrorPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="w-full max-w-sm space-y-6 px-4 text-center">
        <h1 className="text-2xl font-semibold tracking-tight">
          Authentication error
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          There was a problem verifying your authentication link. It may have
          expired or already been used.
        </p>
        <Link
          href="/login"
          className="inline-block rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-900 dark:hover:bg-zinc-200"
        >
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
