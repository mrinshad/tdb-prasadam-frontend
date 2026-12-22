import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="py-10">
      <title>Page not found | TDB Prasadam</title>
      <h1 className="text-3xl">This page does not exist</h1>
      <p className="mt-2">The link may be old or mistyped.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Go to prasadam list
      </Link>
    </div>
  )
}
