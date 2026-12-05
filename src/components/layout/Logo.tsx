import { brandAssets } from '@/content/site';

export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="AgriRovr home">
      <img className="brand-image" src={brandAssets.logo} alt="" />
      <span>
        Agri<span>Rovr</span>
      </span>
    </a>
  );
}
