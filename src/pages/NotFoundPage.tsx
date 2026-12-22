import { Link } from 'react-router'
import { PageIntro } from '../components/PageIntro'
import { useLanguage } from '../lib/language'

export function NotFoundPage() {
  const { t } = useLanguage()
  return (
    <>
      <title>{`${t('Page not found')} | TDB Prasadam`}</title>
      <PageIntro title={t('This page does not exist')}>
        <p>{t('The link may be old or mistyped.')}</p>
        <Link to="/" className="btn btn-primary mt-6">
          {t('Go to prasadam list')}
        </Link>
      </PageIntro>
    </>
  )
}
