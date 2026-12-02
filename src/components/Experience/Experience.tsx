import { experience, type ExperienceEntry } from '../../data'
import { useReveal } from '../../hooks'
import SectionHeading from '../SectionHeading/SectionHeading'
import './Experience.css'

// "06/2019 – 04/2022" style periods -> the company's overall span, e.g. "2019 – 2022".
function yearSpan(entry: ExperienceEntry): string {
  const years = entry.roles.flatMap((r) => r.period.match(/\d{4}/g) ?? []).map(Number)
  const start = Math.min(...years)
  const end = Math.max(...years)
  return start === end ? `${start}` : `${start} – ${end}`
}

// Vertical timeline: every employer is visible at once, newest first.
export default function Experience() {
  const { ref, className } = useReveal()

  return (
    <section className="section" id="experience" ref={ref}>
      <div className={className}>
        <SectionHeading title="Experience" />

        <ol className="exp-timeline">
          {experience.map((e) => (
            <li className="exp-item" key={e.company}>
              <p className="exp-when">{yearSpan(e)}</p>
              <span className="exp-dot" aria-hidden="true" />
              <div className="exp-card">
                <h3 className="exp-company">{e.company}</h3>
                {e.roles.map((r) => (
                  <div className="exp-role" key={r.role + r.period}>
                    <h4 className="exp-role-title">{r.role}</h4>
                    <p className="muted small">{r.period}</p>

                    {r.highlightsAsSteps ? (
                      <ol className="exp-mini-steps" aria-label="Key milestones">
                        {r.highlights.map((h) => (
                          <li key={h} className="exp-mini-step">{h}</li>
                        ))}
                      </ol>
                    ) : (
                      <ul className="exp-chips" aria-label="Key facts">
                        {r.highlights.map((h) => (
                          <li key={h} className="exp-chip">{h}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
