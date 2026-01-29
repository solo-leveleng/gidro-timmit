import "./Footer.css"

const MissionSection = () => (
  <section className="mission-section">
    <div className="mission-content">
      <div className="mission-icon">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M20 0L38.1818 10.5V31.5L20 42L1.81818 31.5V10.5L20 0Z" fill="#F4A236" />
        </svg>
      </div>

      <h2 className="mission-title">
        Our mission is to<br />encourage readiness for all
      </h2>

      <p className="mission-text">
        It's our dream that one day, everyday readiness will be quite ordinary
        — like brushing your teeth.<br />
        A little bit of effort with a big payoff.
      </p>

      <button className="mission-button">
        Learn more about us
      </button>
    </div>


    <div className="mission-illustration">
      <div className="illustration-container">

        <svg viewBox="0 0 1440 320" className="illustration-svg">

          <path d="M0,280 C200,240 400,320 600,280 C800,240 1000,300 1200,270 C1400,240 1440,280 1440,280 V320 H0 Z" fill="#24413A" />
          <path d="M0,300 C300,280 600,320 900,290 C1200,260 1440,300 1440,300 V320 H0 Z" fill="#1B312B" />


          <g fill="#E5E7EB" opacity="0.6">
            <circle cx="450" cy="120" r="30" />
            <circle cx="490" cy="120" r="40" />
            <circle cx="530" cy="120" r="30" />
            <circle cx="1000" cy="150" r="35" fill="#FCEBC5" opacity="1" />
          </g>


          <rect x="250" y="240" width="40" height="40" fill="#FCEBC5" />
          <rect x="980" y="250" width="30" height="30" fill="#8B5CF6" />
          <circle cx="450" cy="290" r="5" fill="#EF4444" />
        </svg>
      </div>
    </div>
  </section>
);

const AppBanner = () => (
  <div className="app-banner-container">
    <div className="app-banner-wrapper">
      <div className="app-banner-card">
        <div className="app-banner-content">
          <h2 className="app-banner-title">
            Stay one step<br />ahead with harbor
          </h2>
          <div className="app-store-buttons">

            <button className="store-button app-store">
              <div className="store-text">
                <div className="store-label">Download on the</div>
                <div className="store-name">App Store</div>
              </div>
            </button>
            <div className="play-store-wrapper">
              <button className="store-button play-store">
                <span className="play-icon">▶</span>
                <div className="store-text">
                  <div className="store-label">Get it on</div>
                  <div className="store-name">Play Store</div>
                </div>
              </button>
              <span className="waitlist-text">Join the Waitlist</span>
            </div>
          </div>
        </div>

        <div className="phone-mockup-wrapper">

          <div className="phone-mockup">
            <div className="phone-screen">
              <div className="phone-header">
                <div className="phone-title">Hurricanes</div>
                <div className="phone-progress-bar"><div className="phone-progress-value"></div></div>
              </div>
              <div className="phone-body">
                <div className="phone-line line-1"></div>
                <div className="phone-line line-2"></div>
                <div className="phone-line line-3"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const NewsletterSection = () => (
  <section className="newsletter-section">
    <div className="newsletter-container">
      <h2 className="newsletter-title">Join harbor high fives</h2>
      <p className="newsletter-text">
        Up high. Down low. Tips on how to find your way through any disaster<br className="desktop-br" />
        in the best way possible: together. And be the first in line for Android.
      </p>

      <div className="newsletter-form">
        <input
          type="email"
          placeholder="Email address"
          className="newsletter-input"
        />
        <button className="newsletter-button">
          SIGN UP
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="5" y1="12" x2="19" y2="12"></line>
            <polyline points="12 5 19 12 12 19"></polyline>
          </svg>
        </button>
      </div>
      <p className="privacy-text">Our commitment to protecting your Data Privacy.</p>
    </div>
  </section>
);

const FooterContent = () => (
  <footer className="footer">
    <div className="footer-container">
      <div className="footer-content">

        <div className="footer-brand">
          <h1 className="footer-logo">harbor</h1>
          <p className="footer-copyright">© 2020 harbor. All rights reserved</p>

          <div className="footer-links-grid">
            <a href="#" className="footer-link">Privacy</a>
            <a href="#" className="footer-link">Terms</a>
            <a href="#" className="footer-link">Journal</a>
            <a href="#" className="footer-link">Contact</a>
            <a href="#" className="footer-link">FAQ</a>
            <a href="#" className="footer-link">Shop</a>
          </div>
        </div>


        <div className="footer-nav-wrapper">
          <div className="footer-nav-links">
            <div className="footer-nav-group">
              <a href="#" className="footer-nav-link">Home</a>
              <a href="#" className="footer-nav-link">About</a>
              <a href="#" className="footer-nav-link">Risks</a>
            </div>


            <div className="footer-socials">
              <a href="#" className="footer-social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"></path>
                </svg>
              </a>
              <a href="#" className="footer-social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="#" className="footer-social-link">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  </footer>
)

const Footer = () => {
  return (
    <div className="landing-wrapper">
      <MissionSection />
      <AppBanner />
      <NewsletterSection />
      <FooterContent />
    </div>
  )
}

export default Footer