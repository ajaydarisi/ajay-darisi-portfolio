import Link from 'next/link';

export default function NotFound() {
  return (
    <main className="container not-found">
      <h1>This page does not exist.</h1>
      <p>The link may be old, or the address may have a typing mistake.</p>
      <Link className="button" href="/">Go to the home page</Link>
    </main>
  );
}
