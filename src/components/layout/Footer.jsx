import { Link } from 'react-router-dom'
import Container from '../ui/Container.jsx'
import Button from '../ui/Button.jsx'
import Input from '../ui/Input.jsx'

const shopLinks = [
  { to: '/fashion', label: 'Fashion' },
  { to: '/beauty', label: 'Beauty' },
  { to: '/electronics', label: 'Electronics' },
  { to: '/chocolate', label: 'Chocolate' },
  { to: '/wholesale', label: 'Wholesale' },
]

const serviceLinks = [
  { to: '/contact', label: 'Contact' },
  { to: '/faq', label: 'FAQ' },
  { to: '/shipping', label: 'Shipping' },
  { to: '/returns', label: 'Returns' },
]

const legalLinks = [
  { to: '/privacy-policy', label: 'Privacy Policy' },
  { to: '/terms', label: 'Terms & Conditions' },
]

const socialLinks = [
  { label: 'Facebook', href: '#' },
  { label: 'Instagram', href: '#' },
  { label: 'YouTube', href: '#' },
]

const paymentMethods = ['bKash', 'Nagad', 'SSLCommerz', 'Cash on Delivery']

function FooterColumn({ title, links }) {
  return (
    <div>
      <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest2 text-brand-gold">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {links.map((link) => (
          <li key={link.label}>
            <Link to={link.to} className="text-sm text-white/75 transition-colors hover:text-white">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default function Footer() {
  function handleNewsletterSubmit(e) {
    e.preventDefault()
    // Newsletter subscription logic will be wired up in a later step.
  }

  return (
    <footer className="bg-brand-forestDark text-white">
      <Container className="grid grid-cols-1 gap-10 py-14 sm:grid-cols-2 lg:grid-cols-5">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link to="/" className="font-display text-2xl font-medium tracking-wide text-white">
            CBSEBA
          </Link>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            About CBSEBA — a Bangladesh-focused destination for fashion, beauty, electronics
            and chocolate, serving both retail and wholesale customers.
          </p>
          <div className="mt-5 flex gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20
                  text-xs text-white/80 transition-colors hover:border-brand-gold hover:text-brand-gold"
              >
                {social.label.charAt(0)}
              </a>
            ))}
          </div>
        </div>

        <FooterColumn title="Shop" links={shopLinks} />
        <FooterColumn title="Customer Service" links={serviceLinks} />
        <FooterColumn title="Legal" links={legalLinks} />

        <div>
          <h3 className="mb-4 text-xs font-semibold uppercase tracking-widest2 text-brand-gold">
            Newsletter
          </h3>
          <p className="mb-4 text-sm text-white/70">
            Get updates on new arrivals and offers.
          </p>
          <form onSubmit={handleNewsletterSubmit} className="flex flex-col gap-2.5">
            <Input
              type="email"
              placeholder="Your email address"
              aria-label="Email address"
              required
              className="border-white/20 bg-white/5 text-white placeholder:text-white/50 focus:border-brand-gold"
            />
            <Button type="submit" variant="gold" size="md" className="w-full justify-center">
              Subscribe
            </Button>
          </form>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-white/60">
            &copy; {new Date().getFullYear()} CBSEBA. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded border border-white/15 bg-white/5 px-3 py-1.5 text-[11px] font-medium text-white/80"
              >
                {method}
              </span>
            ))}
          </div>
        </Container>
      </div>
    </footer>
  )
}
