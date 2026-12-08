export default function Home() {
  return (
    <main id="top">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="UTXOS home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>utxos</span>
        </a>
        <nav className="main-nav" aria-label="Main navigation">
          <a href="#benefits">Why UTXOS</a>
          <a href="#how-it-works">How it works</a>
        </nav>
        <a className="header-link" href="#how-it-works">
          Get started <span aria-hidden="true">↗</span>
        </a>
      </header>

      <section className="hero page-width" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow">
            <span className="eyebrow-dot" />
            A better view of your bitcoin
          </p>
          <h1 id="hero-title">
            Bitcoin,
            <br />
            without the
            <br />
            <span>loose ends.</span>
          </h1>
          <p className="hero-description">
            Your wallet is made of individual coins. UTXOS helps you see them
            clearly, understand what they mean, and spend with intention.
          </p>
          <div className="hero-actions">
            <a className="button button-dark" href="#how-it-works">
              See how it works <span aria-hidden="true">→</span>
            </a>
            <p className="action-note">For people who value self-custody.</p>
          </div>
          <div className="hero-proof">
            <span className="proof-icon" aria-hidden="true">₿</span>
            <p>
              <strong>Your keys stay yours.</strong>
              <br />
              A clearer view, not another custodian.
            </p>
          </div>
        </div>

        <div className="hero-visual" aria-label="Illustrative wallet overview">
          <div className="visual-orbit orbit-one" />
          <div className="visual-orbit orbit-two" />
          <div className="wallet-card">
            <div className="wallet-card-heading">
              <div>
                <p className="card-overline">WALLET OVERVIEW</p>
                <h2>Your bitcoin</h2>
              </div>
              <span className="sample-label">SAMPLE VIEW</span>
            </div>
            <div className="balance-block">
              <p>Total balance</p>
              <strong>0.2841 <span>BTC</span></strong>
              <div className="balance-caption">
                <span className="balance-dot" />
                Across 12 individual coins
              </div>
            </div>
            <div className="coin-list-heading">
              <span>Your coins</span>
              <span>Amount</span>
            </div>
            <div className="coin-row">
              <span className="coin-icon coin-icon-orange">₿</span>
              <span className="coin-info">
                <strong>Cold storage</strong>
                <small>bc1q…8x2f · 2 days ago</small>
              </span>
              <span className="coin-amount">
                <strong>0.1800</strong>
                <small>BTC</small>
              </span>
            </div>
            <div className="coin-row">
              <span className="coin-icon coin-icon-green">₿</span>
              <span className="coin-info">
                <strong>Everyday wallet</strong>
                <small>bc1q…3m9a · 1 week ago</small>
              </span>
              <span className="coin-amount">
                <strong>0.0741</strong>
                <small>BTC</small>
              </span>
            </div>
            <div className="coin-row">
              <span className="coin-icon coin-icon-blue">₿</span>
              <span className="coin-info">
                <strong>Long-term savings</strong>
                <small>bc1q…6p1c · 3 months ago</small>
              </span>
              <span className="coin-amount">
                <strong>0.0300</strong>
                <small>BTC</small>
              </span>
            </div>
            <div className="wallet-card-footer">
              <span className="footer-check" aria-hidden="true">✓</span>
              <span>Understand every coin before you spend.</span>
            </div>
          </div>
          <div className="floating-note">
            <span className="floating-note-icon" aria-hidden="true">✳</span>
            <span>
              <strong>One wallet.</strong>
              <br />
              Every coin in view.
            </span>
          </div>
          <div className="decorative-star" aria-hidden="true">✳</div>
        </div>
      </section>

      <section className="value-strip" aria-label="UTXOS principles">
        <div className="page-width value-strip-inner">
          <p>Bitcoin should feel simple.</p>
          <span>Built for self-custody</span>
          <span>Designed around your UTXOs</span>
          <span>Clarity before every spend</span>
        </div>
      </section>

      <section className="benefits section page-width" id="benefits">
        <div className="section-heading">
          <p className="eyebrow">A little more clarity</p>
          <h2>
            Bitcoin is yours.
            <br />
            <span>Know what’s inside.</span>
          </h2>
          <p className="section-intro">
            UTXOS brings the pieces of your wallet into focus, so you can make
            better decisions without needing to become a protocol expert.
          </p>
        </div>
        <div className="benefit-grid">
          <article className="benefit-card">
            <span className="benefit-number">01</span>
            <span className="benefit-icon icon-stack" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <h3>See every coin</h3>
            <p>
              Get a straightforward picture of the individual outputs that
              make up your bitcoin balance.
            </p>
          </article>
          <article className="benefit-card">
            <span className="benefit-number">02</span>
            <span className="benefit-icon icon-spark" aria-hidden="true">✳</span>
            <h3>Spend with context</h3>
            <p>
              Understand which coins you’re using and make more considered
              choices when it’s time to transact.
            </p>
          </article>
          <article className="benefit-card">
            <span className="benefit-number">03</span>
            <span className="benefit-icon icon-shield" aria-hidden="true">✓</span>
            <h3>Keep control</h3>
            <p>
              Stay in charge of your bitcoin. UTXOS is designed to inform your
              self-custody, not get between you and it.
            </p>
          </article>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="page-width how-inner">
          <div className="how-copy">
            <p className="eyebrow">A simpler way to manage your coins</p>
            <h2>
              From a balance
              <br />
              to the <span>whole picture.</span>
            </h2>
            <p>
              A single number can’t tell you the whole story. UTXOS gives you a
              more useful way to understand what you hold.
            </p>
            <a className="text-link" href="#top">
              Back to the top <span aria-hidden="true">↑</span>
            </a>
          </div>
          <ol className="steps-list">
            <li>
              <span className="step-index">01</span>
              <div>
                <h3>Get the full picture</h3>
                <p>See your wallet as a collection of coins, not just a total.</p>
              </div>
            </li>
            <li>
              <span className="step-index">02</span>
              <div>
                <h3>Understand your options</h3>
                <p>Know what you’re working with before you make a move.</p>
              </div>
            </li>
            <li>
              <span className="step-index">03</span>
              <div>
                <h3>Choose with confidence</h3>
                <p>Make your next bitcoin spend a deliberate one.</p>
              </div>
            </li>
          </ol>
        </div>
      </section>

      <section className="closing page-width">
        <div className="closing-mark" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <p className="eyebrow">Your bitcoin, better understood</p>
        <h2>
          Make room for
          <br />
          <span>better bitcoin.</span>
        </h2>
        <a className="button button-dark" href="#top">
          Explore UTXOS <span aria-hidden="true">↑</span>
        </a>
      </section>

      <footer className="site-footer page-width">
        <a className="brand footer-brand" href="#top" aria-label="UTXOS home">
          <span className="brand-mark" aria-hidden="true">
            <span />
            <span />
            <span />
          </span>
          <span>utxos</span>
        </a>
        <p>Bitcoin, without the loose ends.</p>
        <span>Made for self-custody.</span>
      </footer>
    </main>
  );
}
