import Link from "next/link";

export default function NotFound() {
  return (
    <div className="edge flex max-w-2xl flex-col items-start py-[clamp(90px,12vw,170px)]">
      <p className="kicker">404 · Page not found</p>
      <h1 className="heading-lg">This page took a different turn.</h1>
      <p className="lead mt-6">
        The link may have expired or moved. Our full collection is just one click away.
      </p>
      <div className="mt-9 flex flex-wrap gap-3">
        <Link href="/" className="btn">Go home <span aria-hidden="true">↗</span></Link>
        <Link href="/shop" className="btn btn-outline">Browse the shop</Link>
      </div>
    </div>
  );
}
