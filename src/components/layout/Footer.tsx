import { ArrowUpRight } from 'lucide-react';
import { Logo } from '@/components/layout/Logo';
import { SocialLinks } from '@/components/layout/SocialLinks';
import { productAnchorId, products } from '@/content/products';
import { footerContent } from '@/content/site';

export function Footer() {
  return (
    <footer>
      <div className="container footer-grid">
        <div>
          <Logo />
          <p className="footer-copy">{footerContent.description}</p>
        </div>
        <div>
          <p className="footer-label">Navigate</p>
          <a href="#home">Home</a>
          <a href="#products">Solutions</a>
          <a href="#journey">Our Journey</a>
          <a href="#contact">Contact</a>
        </div>
        <div>
          <p className="footer-label">Solutions</p>
          {products.map((product) => (
            <a href={`#${productAnchorId(product.name)}`} key={product.name}>
              {product.name}
            </a>
          ))}
        </div>
        <div>
          <p className="footer-label">Connect</p>
          <a href="#contact">
            Start a conversation <ArrowUpRight size={14} />
          </a>
          <SocialLinks />
        </div>
      </div>
      <div className="container footer-bottom">
        <span>{footerContent.copyright}</span>
        <span className="mono">{footerContent.systemTag}</span>
      </div>
    </footer>
  );
}
