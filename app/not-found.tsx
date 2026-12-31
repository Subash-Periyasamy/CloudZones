import Link from "next/link";

export default function NotFound() {
  return (
    <section className="page-head">
      <div className="wrap">
        <h1>This page does not exist</h1>
        <p className="lead">The link may be old or mistyped.</p>
        <Link className="button primary" href="/">
          Go to the home page
        </Link>
      </div>
    </section>
  );
}
