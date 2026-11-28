import { Link } from 'react-router-dom'
import Button from '../components/Button.jsx'
import Reveal from '../components/Reveal.jsx'
import SmartImage from '../components/SmartImage.jsx'
import TeamCard from '../components/TeamCard.jsx'
import { usePageTitle } from '../hooks/usePageTitle.js'
import { site, team } from '../data/site.js'
import { ArrowRight, Mail } from '../components/Icons.jsx'

export default function Team() {
  usePageTitle('Team')

  return (
    <>
      <header className="page-intro">
        <div className="page-intro__media" aria-hidden="true">
          <SmartImage src={site.teamImage} alt="" priority sizes="100vw" />
        </div>
        <div className="container">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">Team</span>
          </nav>
          <h1>Advisors, not agents.</h1>
          <p>
            Four senior specialists, each with a defined market and a shared standard. You will
            work with one of them from first conversation to completion.
          </p>
        </div>
      </header>

      <section className="section">
        <div className="container">
          <div className="team-page-grid">
            {team.map((member, index) => (
              <Reveal key={member.id} delay={index * 80}>
                <TeamCard member={member} sizes="(min-width: 1024px) 44vw, 88vw" />
                <p className="team-page__contact">
                  <a href={`mailto:${member.email}`} className="text-link">
                    <Mail /> {member.email}
                  </a>
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--navy on-dark team-join">
        <div className="container team-join__inner">
          <div>
            <p className="eyebrow">Careers</p>
            <h2 className="section-title">We are always interested in good people.</h2>
            <p className="lede">
              If you represent homes with the same care we do, and would like to work with a
              smaller, more deliberate practice, write to us.
            </p>
          </div>
          <Button href={`mailto:${site.email}?subject=Joining%20Horizon%20Properties`} variant="outline-light" size="lg">
            Write to us <ArrowRight />
          </Button>
        </div>
      </section>
    </>
  )
}
