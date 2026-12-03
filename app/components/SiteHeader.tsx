import Link from "next/link";

import { NavLinks } from "./NavLinks";
import { site } from "@/lib/data/site";

export function SiteHeader() {
  return (
    <header className="site-header reference-topbar">
      <div className="container header-inner">
        <Link href="/" className="top-domain">{site.domain}</Link>
        <span className="top-status">{site.openToWork ? "open to backend roles and contract systems work" : site.role}</span>
        <div className="header-actions">
          <NavLinks />
          <a className="top-email" href={`mailto:${site.email}`}>{site.email}</a>
        </div>
      </div>
    </header>
  );
}
