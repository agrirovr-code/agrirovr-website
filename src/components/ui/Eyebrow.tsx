import { brandAssets } from '@/content/site';

export function Eyebrow({ children }: { children: string }) {
  return (
    <p className="eyebrow">
      <img src={brandAssets.pointer} alt="" />
      {children}
    </p>
  );
}
