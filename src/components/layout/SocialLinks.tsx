import { socialLinks } from '@/content/site';

export function SocialLinks() {
  return (
    <div className="social-links">
      {socialLinks.map(({ label, href, icon: Icon, className }) => (
        <a
          className={className}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          key={label}
        >
          <Icon size={20} strokeWidth={2} />
        </a>
      ))}
    </div>
  );
}
