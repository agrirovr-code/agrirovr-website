import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ProductCarousel } from '@/components/ui/ProductCarousel';
import { homeMedia, missionPrinciples, whyAgriRovr } from '@/content/home';
import { productAnchorId, products } from '@/content/products';

export function HomePage() {
  return (
    <>
      <Nav page="home" />
      <main>
        <section className="hero">
          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            poster={homeMedia.heroPoster}
          >
            <source src={homeMedia.heroVideo} type="video/mp4" />
          </video>
          <div className="hero-overlay" />
          <div className="hero-grid" />
          <a className="scroll-cue" href="#about" aria-label="Scroll to explore">
            <span className="scroll-rover-scene" aria-hidden="true">
              <svg viewBox="0 0 64 40" className="scroll-rover-svg">
                {/* antenna */}
                <line x1="40" y1="10" x2="43" y2="4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                <circle className="rover-antenna-dot" cx="43" cy="3.5" r="1.8" fill="currentColor" />
                {/* body */}
                <rect x="16" y="10" width="32" height="13" rx="4" fill="none" stroke="currentColor" strokeWidth="1.6" />
                {/* visor */}
                <rect className="rover-visor" x="21" y="14" width="16" height="5" rx="2.5" fill="currentColor" opacity=".85" />
                {/* wheels */}
                <g className="rover-wheel" style={{ transformOrigin: '24px 26px' }}>
                  <circle cx="24" cy="26" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <line x1="24" y1="22.5" x2="24" y2="29.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  <line x1="20.5" y1="26" x2="27.5" y2="26" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </g>
                <g className="rover-wheel" style={{ transformOrigin: '40px 26px' }}>
                  <circle cx="40" cy="26" r="5" fill="none" stroke="currentColor" strokeWidth="1.6" />
                  <line x1="40" y1="22.5" x2="40" y2="29.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                  <line x1="36.5" y1="26" x2="43.5" y2="26" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                </g>
                {/* headlight glow */}
                <circle className="rover-light" cx="50" cy="16.5" r="1.6" fill="currentColor" />
              </svg>
              <i className="scroll-rover-ground" />
            </span>
            <span className="scroll-cue-label">Scroll</span>
          </a>
        </section>

        <section id="about" className="section intro">
          <div className="container two-col">
            <div>
              <Eyebrow>Who we are</Eyebrow>
              <h2>
                Farming, connected by <span className="accent-teal">intelligence.</span>
              </h2>
            </div>
            <div className="intro-copy">
              <p className="lead">
                AgriRovr is an AgriTech innovation company building an integrated ecosystem for the
                farms of tomorrow.
              </p>
              <p>
                By bringing together agrivoltaics, autonomous agricultural robotics, Vision AI, IoT
                sensors, and cloud-based analytics, we help farmers manage resources more
                intelligently and make better decisions through real-time data.
              </p>
              <a className="inline-link" href="#products">
                Our approach <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="container two-col intro-row-2">
            <div>
              <Eyebrow>Our fleet</Eyebrow>
              <h2>
                Farms, operated by <span className="accent-teal">ROVR</span>
              </h2>
            </div>
            <div className="intro-copy">
              <p className="lead">
                The autonomous workforce behind every AgriRovr farm is Remote Operated Vehicles
                &amp; Robotics.
              </p>
              <p>
                From soil-ready rovers that scout and cultivate to aerial units that monitor crop
                health, our fleet works around the clock so farms run themselves — fewer hands in
                the field, more intelligence in the loop.
              </p>
              <a className="inline-link" href="#products-agrirover">
                Meet ROVR <ArrowRight size={16} />
              </a>
            </div>
          </div>
        </section>

        <section className="section mission">
          <div className="container mission-layout">
            <div className="mission-image">
              <img
                src={homeMedia.missionImage}
                alt="Connected agricultural robotics and farm intelligence system"
              />
            </div>
            <div>
              <Eyebrow>Our mission</Eyebrow>
              <h2>
                Build smarter farms.
                <br />
                <span className="accent-teal">Grow a more sustainable future.</span>
              </h2>
              <p className="lead">
                We believe the future of agriculture lies in combining practical engineering with
                intelligent technology.
              </p>
              <p>
                AgriRovr is developing solutions designed to connect renewable energy, automate
                repetitive field tasks, and transform agricultural data into actionable insights.
              </p>
              <div className="principles">
                {missionPrinciples.map((item) => (
                  <div key={item.index}>
                    <strong>{item.index}</strong>
                    <span>
                      <b>{item.title}</b> — {item.detail}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="section ecosystem">
          <div className="container">
            <div className="section-heading">
              <div>
                <Eyebrow>The ecosystem</Eyebrow>
                <h2>
                  Three technologies.
                  <br />
                  <span className="muted">One connected farm.</span>
                </h2>
              </div>
              <p>
                An integrated approach to agricultural energy, field automation, and data-driven
                decision-making.
              </p>
            </div>
            <figure className="ecosystem-figure">
              <img
                src={homeMedia.ecosystemDiagram}
                alt="AgriVoltaic, AgriRover and AgriSense connected as one system across three layers"
              />
            </figure>
            <div className="product-strip">
              {products.map((product, index) => (
                <article className={`product-card ${product.accent}`} key={product.name}>
                  <div className="card-image">
                    <ProductCarousel
                      images={product.images}
                      alt={product.name}
                      variant="card"
                      badge={`0${index + 1}`}
                    />
                  </div>
                  <div className="card-content">
                    <span className="mono card-category">{product.category}</span>
                    <h3>{product.name}</h3>
                    <p>{product.tagline}</p>
                    <div className="card-footer">
                      <a
                        href={`#${productAnchorId(product.name)}`}
                        className="circle-link"
                        aria-label={`Discover ${product.name}`}
                      >
                        <ArrowUpRight size={18} />
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section why" aria-labelledby="why-title">
          <div className="container">
            <Eyebrow>The Value Proposition</Eyebrow>
            <h2 id="why-title">
              Why <span className="accent-teal">AgriRovr</span>
            </h2>
            <ul className="why-table">
              {whyAgriRovr.map(({ icon: Icon, title, detail, highlight }) => (
                <li className={highlight ? 'why-item highlight' : 'why-item'} key={title}>
                  <Icon size={28} strokeWidth={1.7} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section collaborate">
          <div className="container narrow-center">
            <Eyebrow>Collaboration</Eyebrow>
            <h2>
              Innovation grows through <span className="accent-teal">collaboration.</span>
            </h2>
            <p>
              We welcome conversations with farmers, growers, universities, research institutions,
              robotics engineers, renewable-energy providers, and agricultural technology partners.
            </p>
            <Button href="#contact" variant="text">
              Let's build the future of farming
            </Button>
          </div>
        </section>

        <section className="closing-cta">
          <div className="container">
            <Eyebrow>Make the next move</Eyebrow>
            <h2>
              Ready to rethink
              <br />
              the way we farm?
            </h2>
            <Button href="#contact">Start a conversation</Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
