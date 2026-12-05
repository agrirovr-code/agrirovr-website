import { Check } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { Button } from '@/components/ui/Button';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ProductCarousel } from '@/components/ui/ProductCarousel';
import { productAnchorId, products } from '@/content/products';

export function ProductsPage() {
  return (
    <>
      <Nav page="products" />
      <main className="page-main">
        <section className="page-hero products-hero">
          <div className="container">
            <h1>
              An integrated
              <br />
              <span className="muted">intelligence system</span>
              <br />
              for agriculture.
            </h1>
            <p>
              Three complementary solutions connecting agricultural energy, autonomous field
              operations, and intelligent farm management.
            </p>
          </div>
        </section>

        <section className="system-map">
          <div className="container">
            <div className="system-intro">
              <Eyebrow>How it works together</Eyebrow>
              <h2>
                One connected ecosystem.
                <br />
                <span className="muted">Three complementary layers.</span>
              </h2>
            </div>
            <div className="map-flow">
              {products.map((product, index) => (
                <div className={`flow-node ${product.accent}`} key={product.name}>
                  <div className="flow-top">
                    <span className="flow-index">0{index + 1}</span>
                    <span className="flow-icon">
                      <product.icon size={24} strokeWidth={1.8} />
                    </span>
                  </div>
                  <strong>{product.name}</strong>
                  <small>{product.flowSubtitle}</small>
                  {index < products.length - 1 && (
                    <span className="flow-connector" aria-hidden="true" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="product-details">
          {products.map((product, index) => (
            <article
              id={productAnchorId(product.name)}
              className={`detail-row ${index % 2 ? 'reverse' : ''}`}
              key={product.name}
            >
              <div className="detail-image">
                <ProductCarousel
                  images={product.images}
                  alt={`${product.name} agricultural environment`}
                  badge={`0${index + 1} / 03`}
                />
              </div>
              <div className="detail-copy">
                <Eyebrow>{product.category}</Eyebrow>
                <h2>{product.name}</h2>
                <h3>{product.tagline}</h3>
                <p>{product.description}</p>
                <div className="capabilities">
                  {product.capabilities.map((capability) => (
                    <span key={capability}>
                      <Check size={15} />
                      {capability}
                    </span>
                  ))}
                </div>
                <Button href="#contact" variant="text">
                  Discuss {product.name}
                </Button>
              </div>
            </article>
          ))}
        </section>

        <section className="products-cta">
          <div className="container">
            <h2>
              Let's build your
              <br />
              <span className="accent-teal">intelligent farm.</span>
            </h2>
            <p>
              Whether you are exploring agricultural robotics, solar-integrated farming, or
              connected analytics, AgriRovr welcomes the conversation.
            </p>
            <Button href="#contact">Contact AgriRovr</Button>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
