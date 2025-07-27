import Link from "next/link";

export default function Nav() {
  return (
    <nav className="bg-teal-800">
      <div className="max-w-6xl m-auto">
        <ul className="h-12 flex items-center gap-4 text-amber-300 font-semibold">
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <Link href="/search">Search</Link>
          </li>
        </ul>
      </div>
    </nav>
  );
}
