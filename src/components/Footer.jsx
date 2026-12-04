import { profile } from '../data/site.js';

const Footer = () => (
  <footer className="border-t border-line">
    <div className="page flex flex-col gap-4 py-10 text-sm text-muted md:flex-row md:items-center md:justify-between">
      <p>
        © {new Date().getFullYear()} {profile.name}. Designed and built by me.
      </p>
      <div className="flex flex-wrap gap-6">
        <a className="link-u hover:text-ink" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="link-u hover:text-ink" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="link-u hover:text-ink" href={profile.links.leetcode} target="_blank" rel="noreferrer">LeetCode</a>
        <a className="link-u hover:text-ink" href={`mailto:${profile.email}`}>Email</a>
      </div>
    </div>
  </footer>
);

export default Footer;
