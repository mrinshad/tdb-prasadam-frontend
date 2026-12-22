import { Link } from 'react-router'
import { PageIntro } from '../components/PageIntro'

export function NotFoundPage() {
  return (
    <>
      <title>Page not found | TDB Prasadam</title>
      <PageIntro title="This page does not exist">
        <p>The link may be old or mistyped.</p>
        <Link to="/" className="btn btn-primary mt-6">
          Go to prasadam list
        </Link>
      </PageIntro>
    </>
  )
}
