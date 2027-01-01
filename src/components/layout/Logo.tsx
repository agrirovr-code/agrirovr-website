/** The logo without its teal circle. Vector trace of `/images/brand/LogoF1.png`, so it follows the theme colour. */
export function LogoBody() {
  return <path fill="currentColor" d="M52 72H972V523L711 321H480ZM144 371H525L1225 916H820Z" />;
}

export function Logo() {
  return (
    <a className="logo" href="#home" aria-label="AgriRovr home">
      <svg className="brand-image" viewBox="50 70 1178 860" aria-hidden="true">
        <LogoBody />
        <circle cx="353" cy="799" r="129" fill="#4596ae" />
      </svg>
      <span>
        Agri<span>Rovr</span>
      </span>
    </a>
  );
}
