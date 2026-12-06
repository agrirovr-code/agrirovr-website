import { ArrowUpRight, BadgeCheck, CalendarDays, MapPin } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { collaborationAreas, journeyTagline, milestones, strategicPartners } from '@/content/journey';
import '@/styles/journey.css';

export function JourneyPage() {
  return (
    <>
      <Nav page="journey" />
      <main className="page-main journey-page">
        <section className="page-hero journey-hero">
          <div className="container">
            <Eyebrow>Our Journey</Eyebrow>
            <h1>
              Our <span className="accent-teal">Journey</span>
            </h1>
            <p className="journey-tagline">{journeyTagline}</p>
            <p className="journey-intro-copy">
              AgriRovr was founded on a simple vision: make intelligent, practical technology a
              working part of agriculture. Built through founder-led effort and strengthened by
              research partnerships, our journey brings robotics, AI, and field experience together
              to shape solutions with farmers in mind.
            </p>
            <div className="journey-hero-meta" aria-label="Journey overview">
              <span><CalendarDays size={15} /> Founded November 2026</span>
              <span><MapPin size={15} /> Research rooted in Sathyamangalam</span>
            </div>
          </div>
        </section>

        <section className="section journey-milestones" aria-labelledby="journey-milestones-title">
          <div className="container">
            <div className="journey-section-heading">
              <div>
                <Eyebrow>Milestones</Eyebrow>
                <h2 id="journey-milestones-title">
                  Progress, <span className="muted">made tangible.</span>
                </h2>
              </div>
              <p>Every step moves the vision closer to research-backed, field-ready innovation.</p>
            </div>

            <ol className="journey-timeline" aria-label="AgriRovr milestones">
              {milestones.map((milestone, index) => (
                <li className="journey-milestone" key={`${milestone.date}-${milestone.title}`}>
                  <div className="journey-milestone-date">
                    <span>{milestone.date}</span>
                  </div>
                  <div className="journey-marker-column" aria-hidden="true">
                    <span className="journey-marker" />
                  </div>
                  <article className="journey-milestone-card">
                    <div className="journey-milestone-meta">
                      <span className="mono">MILESTONE / 0{index + 1}</span>
                      {index === milestones.length - 1 && <span className="journey-current">Latest</span>}
                    </div>
                    <h3>{milestone.title}</h3>
                    <p>{milestone.description}</p>
                  </article>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section journey-partnership" aria-labelledby="journey-partnership-title">
          <div className="container">
            <div className="journey-section-heading">
              <div>
                <Eyebrow>Strategic Partnerships</Eyebrow>
                <h2 id="journey-partnership-title">
                  Built through <span className="muted">collaboration.</span>
                </h2>
              </div>
              <p>Research institutions bring knowledge, talent, and experimentation into the journey.</p>
            </div>

            <div className="journey-partner-list">
              {strategicPartners.map((partner) => (
                <article className="journey-partner-card" key={partner.name}>
                  <div className="journey-partner-heading">
                    <div className="journey-partner-mark" aria-hidden="true">
                      <partner.icon size={25} strokeWidth={1.7} />
                    </div>
                    <div className="journey-partner-title">
                      <span className="mono">INITIAL STRATEGIC PARTNER</span>
                      <h3>{partner.name}</h3>
                      <p><MapPin size={15} /> {partner.location}</p>
                    </div>
                    <span className="journey-mou-status">
                      <BadgeCheck size={17} /> {partner.status}
                    </span>
                  </div>

                  <div className="journey-partner-overview">
                    <figure className="journey-partner-figure">
                      <img src={partner.imageUrl} alt={partner.imageAlt} loading="lazy" />
                      <figcaption>{partner.imageCaption}</figcaption>
                    </figure>

                    <div className="journey-partner-summary">
                      <Eyebrow>{partner.partnershipType}</Eyebrow>
                      <p>{partner.description}</p>
                      <div className="journey-collaboration-list">
                        <span className="mono">COLLABORATION AREAS</span>
                        <ul>
                          {collaborationAreas.map((area) => <li key={area}>{area}</li>)}
                        </ul>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="products-cta journey-cta">
          <div className="container">
            <Eyebrow>Open collaboration</Eyebrow>
            <h2>
              Let&apos;s Build the
              <br />
              <span className="accent-teal">Future of Agriculture.</span>
            </h2>
            <p className="journey-cta-support">Innovation starts with collaboration.</p>
            <p>
              We welcome academic institutions, research organisations, industry partners,
              investors, and innovators who share a vision for more capable agriculture.
            </p>
            <Button href="#contact">
              Let&apos;s Collaborate <ArrowUpRight size={17} />
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}