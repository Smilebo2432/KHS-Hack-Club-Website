import React from "react"
import Link from "next/link"

function ExternalLink(
  props: React.ComponentProps<typeof Link> & { children: React.ReactNode }
) {
  return (
    <Link
      {...props}
      target="_blank"
      rel="noreferrer noopener"
      className={[
        "text-sm text-muted-foreground hover:text-foreground transition-colors",
        props.className ?? "",
      ].join(" ")}
    />
  )
}

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t bg-neutral-950 text-neutral-100">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 items-start">
          {/* Column: Hack Club */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Hack Club</h3>
            <ul className="space-y-2">
              <li>
                <ExternalLink href="https://hackclub.com/philosophy">Philosophy</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/team">Our Team & Board</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/jobs">Jobs</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/brand">Brand guide</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/press">Press Inquiries</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/donate">Donate</ExternalLink>
              </li>
            </ul>
            <p className="mt-6 text-xs text-neutral-400">
              © {year} Hack Club. 501(c)(3) nonprofit (EIN: 81-2908499)
            </p>
          </div>

          {/* Column: Resources */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Resources</h3>
            <ul className="space-y-2">
              <li>
                <ExternalLink href="https://hackclub.com/community">Community Events</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/jams">Jams</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/toolbox">Toolbox</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/clubs">Clubs Map</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/conduct">Code of Conduct</ExternalLink>
              </li>
              <li>
                <ExternalLink href="https://hackclub.com/privacy">Privacy & Terms</ExternalLink>
              </li>
            </ul>
          </div>

          {/* Column: Social + Contact */}
          <div>
            <div className="mb-4">
              <img
                src="https://assets.hackclub.com/flag-standalone-wtransparent.svg"
                alt="Hack Club flag"
                className="h-8 w-auto"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 mb-4">
              <SocialIcon href="https://hackclub.com/slack" label="Slack">
                <SlackIcon />
              </SocialIcon>
              <SocialIcon href="https://twitter.com/hackclub" label="Twitter">
                <TwitterIcon />
              </SocialIcon>
              <SocialIcon href="https://github.com/hackclub" label="GitHub">
                <GitHubIcon />
              </SocialIcon>
              <SocialIcon href="https://facebook.com/hackclubhq" label="Facebook">
                <FacebookIcon />
              </SocialIcon>
              <SocialIcon href="https://youtube.com/@hackclub" label="YouTube">
                <YouTubeIcon />
              </SocialIcon>
              <SocialIcon href="https://instagram.com/hackclub" label="Instagram">
                <InstagramIcon />
              </SocialIcon>
              <SocialIcon href="mailto:team@hackclub.com" label="Email">
                <MailIcon />
              </SocialIcon>
            </div>

            <p className="text-sm font-medium">1-855-625-HACK</p>
            <p className="text-xs text-neutral-400">(all toll-free)</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string
  label: string
  children: React.ReactNode
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer noopener"
      className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-neutral-800 hover:bg-neutral-700 transition-colors"
      aria-label={label}
    >
      <span className="text-neutral-100" aria-hidden>
        {children}
      </span>
    </a>
  )
}

// Minimal, lightweight icons (stroke-based) to avoid extra deps
function SlackIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 14a2 2 0 1 1 0-4h2v2a2 2 0 1 1-2 2Z"/>
      <path d="M9 10V8a2 2 0 1 1 4 0v2"/>
      <path d="M15 10h2a2 2 0 1 1 0 4h-2v-2"/>
      <path d="M9 14H7a2 2 0 1 1 0-4h2"/>
    </svg>
  )
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M22 5.8c-.7.3-1.5.5-2.2.6.8-.5 1.4-1.3 1.7-2.2-.8.5-1.7.9-2.6 1.1A3.9 3.9 0 0 0 12 7.9c0 .3 0 .5.1.8A11.1 11.1 0 0 1 3 4.9a3.9 3.9 0 0 0 1.2 5.2c-.6 0-1.2-.2-1.7-.5v.1c0 1.9 1.4 3.6 3.3 3.9-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.6 2 2.7 3.7 2.7A7.9 7.9 0 0 1 2 18.4a11.2 11.2 0 0 0 6 1.8c7.2 0 11.1-6 11.1-11.1v-.5c.8-.5 1.4-1.2 1.9-1.8Z"/>
    </svg>
  )
}

function GitHubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden>
      <path fillRule="evenodd" d="M12 2C6.5 2 2 6.6 2 12.3c0 4.5 2.9 8.3 6.9 9.6.5.1.6-.2.6-.5v-1.8c-2.8.6-3.4-1.4-3.4-1.4-.4-1.1-1-1.4-1-1.4-.9-.7.1-.7.1-.7 1 .1 1.5 1 1.5 1 .9 1.6 2.5 1.1 3 .8.1-.7.3-1.1.6-1.4-2.2-.3-4.5-1.1-4.5-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1 .8-.2 1.6-.3 2.4-.3s1.6.1 2.4.3c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .3.3.6.8.6 1.7v2.5c0 .3.1.6.6.5 4-1.3 6.9-5.1 6.9-9.6C22 6.6 17.5 2 12 2Z"/>
    </svg>
  )
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M22 12a10 10 0 1 0-11.6 9.9v-7h-2.3V12h2.3V9.8c0-2.3 1.4-3.6 3.5-3.6 1 0 2 .2 2 .2v2.2h-1.1c-1.1 0-1.5.7-1.5 1.4V12h2.6l-.4 2.9h-2.2v7A10 10 0 0 0 22 12Z"/>
    </svg>
  )
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M23 12s0-3.3-.4-4.9c-.2-.9-.9-1.5-1.8-1.8C18.9 4.8 12 4.8 12 4.8s-6.9 0-8.8.5c-.9.2-1.6.9-1.8 1.8C1 8.7 1 12 1 12s0 3.3.4 4.9c.2.9.9 1.5 1.8 1.8 1.9.5 8.8.5 8.8.5s6.9 0 8.8-.5c.9-.2 1.6-.9 1.8-1.8.4-1.6.4-4.9.4-4.9ZM10 8.9l5.3 3.1L10 15.1V8.9Z"/>
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
      <path d="M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v10a3 3 0 0 0 3 3h10a3 3 0 0 0 3-3V7a3 3 0 0 0-3-3H7Zm5 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm6.5-.8a1.2 1.2 0 1 1 0 2.5 1.2 1.2 0 0 1 0-2.5Z"/>
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="16" x="2" y="4" rx="2"/>
      <path d="m22 7-8.97 5.7a2 2 0 0 1-2.06 0L2 7"/>
    </svg>
  )
}
