import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBehance,
  faFacebook,
  faInstagram,
  faLinkedin,
  faTiktok,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import "./site-frame.css";

const topNavigation = [
  { label: "HOME", href: "#home", variant: "purple" },
  { label: "DESIGN", href: "#des_projects", variant: "yellow" },
  { label: "DEV", href: "#dev_projects", variant: "purple" },
  { label: "SKILLS", href: "#skills", variant: "yellow" },
];

const bottomNavigation = [
  { label: "VENTURES", href: "#ventures", variant: "purple" },
  { label: "SERVICES", href: "#services", variant: "yellow" },
  { label: "ABOUT", href: "#about", variant: "purple" },
  { label: "CONTACT", href: "#contact", variant: "yellow" },
];

const socialLinks = {
  left: [
    {
      label: "Instagram",
      href: "https://instagram.com/",
      icon: faInstagram,
    },
    {
      label: "YouTube",
      href: "https://youtube.com/",
      icon: faYoutube,
    },
    {
      label: "LinkedIn",
      href: "https://linkedin.com/",
      icon: faLinkedin,
    },
  ],

  right: [
    {
      label: "TikTok",
      href: "https://tiktok.com/",
      icon: faTiktok,
    },
    {
      label: "Behance",
      href: "https://www.behance.net/rhodevanwyk",
      icon: faBehance,
    },
    {
      label: "Facebook",
      href: "https://facebook.com/",
      icon: faFacebook,
    },
  ],
};


/* =========================================================
   TOP / BOTTOM NAVIGATION
   ========================================================= */

function NavigationBar({ items, position }) {
  return (
    <nav
      className={`site-navigation site-navigation--${position}`}
      aria-label={`${position} navigation`}
    >
      {items.map((item) => (
        <a
          key={item.label}
          href={item.href}
          className={`site-navigation__item site-navigation__item--${item.variant}`}
        >
          {item.label}
        </a>
      ))}
    </nav>
  );
}


/* =========================================================
   SOCIAL RAIL
   ========================================================= */

function SocialRail({ side }) {
  return (
    <aside
      className={`site-social-rail site-social-rail--${side}`}
      aria-label={`${side} social links`}
    >
      <div className="site-social-rail__links">
        {socialLinks[side].map((social) => (
          <a
            key={social.label}
            className="site-social-link"
            href={social.href}
            target="_blank"
            rel="noreferrer"
            aria-label={social.label}
          >
            <FontAwesomeIcon
              icon={social.icon}
              aria-hidden="true"
              className="site-social-link__icon"
            />
          </a>
        ))}
      </div>
    </aside>
  );
}


/* =========================================================
   SITE FRAME
   ========================================================= */

export default function SiteFrame() {
  return (
    <>
      <NavigationBar
        items={topNavigation}
        position="top"
      />

      <SocialRail side="left" />

      <SocialRail side="right" />

      <NavigationBar
        items={bottomNavigation}
        position="bottom"
      />
    </>
  );
}