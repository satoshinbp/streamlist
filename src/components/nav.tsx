import Link from "next/link";

export default function Nav() {
  return (
    <nav>
      <ul className="h-12 flex items-center gap-4 font-semibold">
        <li>
          <Link href="/">Home</Link>
        </li>
        <li>
          <Link href="/search">Search</Link>
        </li>
      </ul>
    </nav>
  );
}
