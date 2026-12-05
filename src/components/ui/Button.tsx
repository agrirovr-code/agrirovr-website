import { ReactNode } from 'react';
import { ArrowUpRight } from 'lucide-react';

type ButtonProps = {
  children: ReactNode;
  href?: string;
  variant?: 'primary' | 'text';
};

export function Button({ children, href = '#contact', variant = 'primary' }: ButtonProps) {
  return (
    <a href={href} className={`button ${variant}`}>
      {children}
      <ArrowUpRight size={17} />
    </a>
  );
}
