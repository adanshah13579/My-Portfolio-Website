import Link from "next/link";
export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6 text-center">
      <div>
        <p className="label">404</p>
        <h1 className="mt-3 text-5xl font-semibold tracking-tight">Page not found</h1>
        <Link href="/" className="btn btn-accent mt-8">Back home</Link>
      </div>
    </main>
  );
}
