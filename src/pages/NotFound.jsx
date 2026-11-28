import Button from '../components/Button.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { ArrowRight, Compass } from '../components/Icons.jsx'

export default function NotFound() {
  usePageTitle('Page not found')

  return (
    <section className="not-found">
      <div className="container not-found__inner">
        <Compass className="not-found__icon" />
        <p className="eyebrow eyebrow--plain">404 — Off the map</p>
        <h1>This address doesn’t exist.</h1>
        <p>
          The page you were looking for has moved or never existed. The collection is a good
          place to start again.
        </p>
        <div className="not-found__actions">
          <Button to="/" variant="primary">
            Back to home <ArrowRight />
          </Button>
          <Button to="/properties" variant="ghost">
            Browse properties
          </Button>
        </div>
      </div>
    </section>
  )
}
