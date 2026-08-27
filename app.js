document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById('app') || document.createElement('div');
  if (!root.id) root.id = 'app';
  if (!root.parentNode) document.body.appendChild(root);

  root.innerHTML = `
    <style>
      :root {
        --bg: #0f172a;
        --bg-soft: #111827;
        --panel: #ffffff;
        --card: #f8fafc;
        --text: #0f172a;
        --muted: #475569;
        --primary: #2563eb;
        --primary-dark: #1d4ed8;
        --accent: #14b8a6;
        --border: rgba(15, 23, 42, 0.08);
        --shadow: 0 20px 50px rgba(15, 23, 42, 0.12);
      }

      * { box-sizing: border-box; }

      html {
        scroll-behavior: smooth;
      }

      body {
        margin: 0;
        font-family: Arial, Helvetica, sans-serif;
        background: linear-gradient(180deg, #eef6ff 0%, #f8fafc 100%);
        color: var(--text);
      }

      a { text-decoration: none; }

      .page {
        min-height: 100vh;
      }

      .container {
        width: min(1120px, calc(100% - 32px));
        margin: 0 auto;
      }

      .topbar {
        position: sticky;
        top: 0;
        z-index: 10;
        background: rgba(255, 255, 255, 0.82);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid var(--border);
      }

      .nav {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 72px;
      }

      .brand {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        font-size: 1.2rem;
        font-weight: 700;
        color: var(--text);
      }

      .brand-mark {
        width: 36px;
        height: 36px;
        display: grid;
        place-items: center;
        border-radius: 12px;
        background: linear-gradient(135deg, var(--primary), var(--accent));
        color: white;
        font-weight: 700;
      }

      .nav-links {
        display: flex;
        align-items: center;
        gap: 26px;
        font-size: 0.96rem;
      }

      .nav-links a {
        color: var(--muted);
        transition: color 0.2s ease;
      }

      .nav-links a:hover {
        color: var(--text);
      }

      .nav-actions {
        display: flex;
        align-items: center;
        gap: 12px;
      }

      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 8px;
        padding: 0.9rem 1.5rem;
        border-radius: 12px;
        border: none;
        cursor: pointer;
        font-weight: 700;
        transition: transform 0.2s ease, box-shadow 0.2s ease;
      }

      .btn:hover {
        transform: translateY(-1px);
      }

      .btn-primary {
        background: linear-gradient(135deg, var(--primary), var(--primary-dark));
        color: white;
        box-shadow: 0 14px 30px rgba(37, 99, 235, 0.28);
      }

      .btn-secondary {
        background: white;
        color: var(--text);
        border: 1px solid var(--border);
      }

      .hero {
        padding: 72px 0 48px;
      }

      .hero-inner {
        display: grid;
        grid-template-columns: 1.2fr 0.8fr;
        gap: 46px;
        align-items: center;
      }

      .eyebrow {
        display: inline-flex;
        align-items: center;
        padding: 0.45rem 0.8rem;
        border-radius: 999px;
        background: rgba(37, 99, 235, 0.08);
        color: var(--primary);
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 0.04em;
        text-transform: uppercase;
      }

      h1 {
        margin: 18px 0 18px;
        font-size: clamp(2.6rem, 5vw, 4.3rem);
        line-height: 1.04;
        letter-spacing: -0.06em;
      }

      .lead {
        max-width: 560px;
        font-size: 1.1rem;
        line-height: 1.7;
        color: var(--muted);
        margin-bottom: 28px;
      }

      .hero-actions {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-bottom: 28px;
      }

      .mini-stats {
        display: flex;
        flex-wrap: wrap;
        gap: 22px;
        color: var(--muted);
        font-size: 0.96rem;
      }

      .mini-stats strong {
        display: block;
        color: var(--text);
        font-size: 1.1rem;
        margin-bottom: 4px;
      }

      .hero-visual {
        position: relative;
      }

      .visual-card {
        position: relative;
        background: linear-gradient(180deg, #ffffff 0%, #eaf2ff 100%);
        border: 1px solid var(--border);
        border-radius: 26px;
        box-shadow: var(--shadow);
        padding: 24px;
      }

      .chart {
        padding: 18px;
        border-radius: 20px;
        background: rgba(248, 250, 252, 0.9);
        border: 1px solid var(--border);
      }

      .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 18px;
        color: var(--muted);
        font-size: 0.82rem;
        font-weight: 700;
      }

      .bars {
        display: flex;
        align-items: end;
        gap: 14px;
        height: 160px;
        padding: 12px 0 0;
      }

      .bar {
        flex: 1;
        border-radius: 12px 12px 0 0;
        background: linear-gradient(180deg, var(--accent), var(--primary));
        opacity: 0.9;
      }

      .bar:nth-child(1) { height: 35%; }
      .bar:nth-child(2) { height: 55%; }
      .bar:nth-child(3) { height: 72%; }
      .bar:nth-child(4) { height: 88%; }
      .bar:nth-child(5) { height: 100%; }

      .floating-card {
        position: absolute;
        right: -18px;
        bottom: 30px;
        width: 180px;
        background: rgba(15, 23, 42, 0.96);
        color: white;
        padding: 18px 16px;
        border-radius: 18px;
        box-shadow: 0 20px 40px rgba(15, 23, 42, 0.2);
      }

      .floating-card small {
        opacity: 0.66;
        display: block;
        margin-bottom: 8px;
      }

      .floating-card strong {
        font-size: 1.7rem;
      }

      .section {
        padding: 48px 0;
      }

      .section-header {
        margin-bottom: 26px;
      }

      .kicker {
        color: var(--primary);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.08em;
        font-size: 0.74rem;
      }

      h2 {
        margin: 8px 0 10px;
        font-size: clamp(2rem, 4vw, 2.7rem);
        letter-spacing: -0.05em;
      }

      .subtext {
        color: var(--muted);
        max-width: 560px;
        line-height: 1.7;
      }

      .feature-grid {
        display: grid;
        grid-template-columns: repeat(3, minmax(0, 1fr));
        gap: 22px;
      }

      .feature {
        background: rgba(255, 255, 255, 0.7);
        border: 1px solid var(--border);
        border-radius: 20px;
        padding: 24px;
      }

      .feature-icon {
        width: 52px;
        height: 52px;
        border-radius: 14px;
        display: grid;
        place-items: center;
        background: linear-gradient(135deg, rgba(37, 99, 235, 0.12), rgba(20, 184, 166, 0.12));
        color: var(--primary);
        font-size: 1.3rem;
        margin-bottom: 18px;
      }

      .feature h3 {
        margin: 0 0 12px;
        font-size: 1.2rem;
      }

      .feature p {
        margin: 0;
        line-height: 1.7;
        color: var(--muted);
      }

      .testimonial {
        background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
        color: white;
        border-radius: 24px;
        padding: 30px;
        box-shadow: var(--shadow);
      }

      .quote {
        font-size: 1.1rem;
        line-height: 1.8;
        color: rgba(255,255,255,0.84);
      }

      .person {
        display: flex;
        align-items: center;
        gap: 14px;
        margin-top: 18px;
      }

      .avatar {
        width: 40px;
        height: 40px;
        border-radius: 50%;
        display: grid;
        place-items: center;
        font-weight: bold;
        background: linear-gradient(135deg, var(--primary), var(--accent));
      }

      .cta {
        padding: 32px 0 72px;
      }

      .cta-box {
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 18px;
        background: linear-gradient(135deg, #eff6ff 0%, #ecfeff 100%);
        border: 1px solid var(--border);
        border-radius: 24px;
        padding: 28px 28px;
      }

      .cta-box h3 {
        margin: 0 0 8px;
        font-size: clamp(1.5rem, 3vw, 2.2rem);
        letter-spacing: -0.04em;
      }

      .cta-box p {
        margin: 0;
        color: var(--muted);
      }

      @media (max-width: 900px) {
        .hero-inner,
        .feature-grid,
        .cta-box {
          grid-template-columns: 1fr;
          display: grid;
        }

        .nav {
          flex-wrap: wrap;
          padding: 16px 0;
          gap: 12px;
        }

        .nav-links {
          width: 100%;
          justify-content: center;
          order: 3;
          flex-wrap: wrap;
          gap: 14px 18px;
        }

        .hero {
          padding-top: 52px;
        }
      }

      @media (max-width: 560px) {
        .hero-actions,
        .nav-actions {
          flex-direction: column;
          align-items: stretch;
        }

        .btn {
          width: 100%;
        }

        .floating-card {
          position: static;
          margin-top: 18px;
          width: 100%;
        }
      }
    </style>

    <div class="page">
      <header class="topbar">
        <div class="container nav">
          <a class="brand" href="#">
            <span class="brand-mark">S</span>
            <span>SimpleSite</span>
          </a>

          <nav class="nav-links" aria-label="Main navigation">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#pricing">Pricing</a>
            <a href="#contact">Contact</a>
          </nav>

          <div class="nav-actions">
            <button class="btn btn-secondary" type="button">Log in</button>
            <button class="btn btn-primary" type="button">Get started</button>
          </div>
        </div>
      </header>

      <main>
        <section class="hero">
          <div class="container hero-inner">
            <div>
              <span class="eyebrow">Build smarter</span>
              <h1>Turn your ideas into a standout digital presence.</h1>
              <p class="lead">
                Launch clean, fast, and conversion-focused websites for your business with tools that help you grow without the usual hassle.
              </p>

              <div class="hero-actions">
                <button class="btn btn-primary" type="button">Create your site</button>
                <button class="btn btn-secondary" type="button">Watch demo</button>
              </div>

              <div class="mini-stats">
                <div>
                  <strong>4.9/5</strong>
                  Rated by customers
                </div>
                <div>
                  <strong>120k+</strong>
                  Sites launched
                </div>
                <div>
                  <strong>3x Faster</strong>
                  Time to market
                </div>
              </div>
            </div>

            <div class="hero-visual" aria-label="Dashboard overview">
              <div class="visual-card">
                <div class="chart">
                  <div class="chart-header">
                    <span>Growth</span>
                    <span style="color:#16a34a;">+24.8%</span>
                  </div>
                  <div class="bars" aria-hidden="true">
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                    <span class="bar"></span>
                  </div>
                </div>
              </div>

              <div class="floating-card">
                <small>Conversion rate</small>
                <strong>8.4%</strong>
              </div>
            </div>
          </div>
        </section>

        <section class="section" id="features">
          <div class="container">
            <div class="section-header">
              <div class="kicker">Features</div>
              <h2>Everything you need to get online</h2>
            </div>

            <div class="feature-grid">
              <article class="feature">
                <div class="feature-icon">⚡</div>
                <h3>Fast setup</h3>
                <p>Get up and running with polished templates and ready-made sections in minutes, not weeks.</p>
              </article>

              <article class="feature">
                <div class="feature-icon">🎯</div>
                <h3>Conversion focus</h3>
                <p>Built to guide visitors from first click to action with thoughtful design and clear messaging.</p>
              </article>

              <article class="feature">
                <div class="feature-icon">📈</div>
                <h3>Smart analytics</h3>
                <p>Track engagement, understand what works, and iterate with confidence using live insights.</p>
              </article>
            </div>
          </div>
        </section>

        <section class="section" id="about">
          <div class="container">
            <div class="testimonial">
              <div class="quote">
                “SimpleSite helped us redesign our online presence without losing our voice. We launched faster, looked more professional, and started seeing better leads almost immediately.”
              </div>
              <div class="person">
                <div class="avatar">AM</div>
                <div>
                  <strong>Alicia Moore</strong><br>
                  <span style="opacity:0.75;">Marketing Lead, North Peak Studio</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section class="cta" id="pricing">
          <div class="container">
            <div class="cta-box">
              <div>
                <h3>Ready to build something bold?</h3>
                <p>Start with a plan that fits your business and grow when you’re ready.</p>
              </div>
              <button class="btn btn-primary" type="button">Start free</button>
            </div>
          </div>
        </section>
      </main>
    </div>
  `;
});
