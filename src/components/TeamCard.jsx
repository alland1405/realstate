import SmartImage from './SmartImage.jsx'
import { Mail, Phone } from './Icons.jsx'

/** Editorial portrait card used on the homepage and the team page. */
export default function TeamCard({ member, sizes = '(min-width: 1024px) 300px, (min-width: 640px) 45vw, 90vw' }) {
  return (
    <article className="team-card">
      <div className="team-card__media">
        <SmartImage src={member.photo} alt={`${member.name}, ${member.role}`} sizes={sizes} />
        <div className="team-card__overlay">
          <a className="team-card__social" href={`mailto:${member.email}`} aria-label={`Email ${member.name}`}>
            <Mail />
          </a>
          <a
            className="team-card__social"
            href={`tel:${member.phone.replace(/[^\d+]/g, '')}`}
            aria-label={`Call ${member.name}`}
          >
            <Phone />
          </a>
        </div>
      </div>
      <div className="team-card__body">
        <h3 className="team-card__name">{member.name}</h3>
        <p className="team-card__role">{member.role}</p>
        {member.focus && <p className="team-card__focus">{member.focus}</p>}
      </div>
    </article>
  )
}
