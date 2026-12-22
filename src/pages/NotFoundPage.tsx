import { Link } from 'react-router'

export function NotFoundPage() {
  return (
    <div className="wrap py-12">
      <title>Page not found | TDB Prasadam</title>
      <h1 className="text-4xl">This page does not exist</h1>
      <p className="mt-2">The link may be old or mistyped.</p>
      <Link to="/" className="btn btn-primary mt-6">
        Go to prasadam list
      </Link>
    </div>
  )
}
