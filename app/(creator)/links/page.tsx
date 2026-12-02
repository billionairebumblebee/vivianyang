import type { Metadata } from "next";
import PlatformIcon from "../../PlatformIcon";
import { founderLinks } from "../../identity";
import CopyCode from "../CopyCode";
import { creatorInstagram, linkGroups } from "../creator-data";

export const metadata: Metadata = {
  title: "Vivibear Official",
  description: "Shop Vivian’s beauty, skincare, fragrance, and clothing links and copy her affiliate codes.",
  alternates: { canonical: "/links" },
};

const socialAccounts = founderLinks.filter(({ icon }) => icon !== "website" && icon !== "cookie");
const handles: Record<string, string> = {
  linkedin: "vivianbuilds",
  facebook: "Vivian Builds",
  github: "@billionairebumblebee",
};

export default function CreatorLinks() {
  return (
    <main id="creator-main" className="links-main">
      <header className="links-hero">
        <h1>Vivibear <em>Official</em></h1>
      </header>
      <p className="links-disclosure">I may earn a commission or rewards when you shop with my codes or use a referral link.</p>
      {linkGroups.map(({ title, links }) => (
        <section className="shop-group" key={title} aria-label={title}>
          <h2>{title}</h2>
          <ul>{links.map(({ name, href, label, action, code }) => (
            <li key={name}>
              <div className="shop-brand"><strong>{name}</strong><small>{label}</small></div>
              {code && <CopyCode code={code} brand={name} />}
              <a className="shop-action" href={href} rel="sponsored noopener noreferrer" target="_blank" aria-label={action + " · " + name}>{action} ↗</a>
            </li>
          ))}</ul>
        </section>
      ))}
      <section className="shop-group" aria-labelledby="social-accounts-title">
        <h2 id="social-accounts-title">Socials</h2>
        <ul className="creator-account-list" aria-label="Social accounts">
          <li><a href={creatorInstagram} target="_blank" rel="noreferrer">
            <PlatformIcon name="instagram" /><span><strong>Vivibear Official</strong><small>@vivian.yain6</small></span>
          </a></li>
          {socialAccounts.map(({ icon, label, href }) => (
            <li key={icon}><a href={href} target="_blank" rel="noreferrer" aria-label={label}>
              <PlatformIcon name={icon} />
              <span><strong>Vivian Builds</strong><small>{handles[icon] ?? "@vivianbuilds"}</small></span>
            </a></li>
          ))}
        </ul>
      </section>
    </main>
  );
}
