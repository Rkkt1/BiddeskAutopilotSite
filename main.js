const app = document.querySelector('#app');

app.innerHTML = `
  <header class="hero">
    <nav class="nav">
      <div class="brand">Biddesk Autopilot</div>
      <div class="nav-links">
        <a href="#services">Services</a>
        <a href="#how">How it works</a>
        <a href="#faq">FAQ</a>
        <a href="/contact.html" class="btn btn-sm">Start the conversation</a>
      </div>
    </nav>

    <section class="hero-copy container">
      <p class="eyebrow">San Diego procurement support</p>
      <h1>Find better bid opportunities. Respond faster. Keep approval in the loop.</h1>
      <p class="lede">Biddesk Autopilot helps contractors monitor public-sector opportunities, qualify fit, extract requirements, and prepare proposal-ready draft materials without turning every bid into a fire drill.</p>
      <div class="cta-row">
        <a class="btn" href="mailto:contact@biddeskautopilot.com?subject=Biddesk%20Autopilot%20Demo%20Request">Email for a demo</a>
        <a class="btn btn-secondary" href="/contact.html">Tell us your workflow</a>
      </div>
      <ul class="hero-points">
        <li>Bid discovery across priority portals</li>
        <li>Compliance-first requirement extraction</li>
        <li>Go / no-go support and draft-ready outputs</li>
      </ul>
    </section>
  </header>

  <main>
    <section class="section container" id="services">
      <p class="section-label">Services</p>
      <h2>What the system helps you do</h2>
      <div class="grid cards-3">
        <article class="card">
          <h3>Bid monitoring</h3>
          <p>Track target agencies and procurement portals for newly posted opportunities, addenda, and deadline shifts.</p>
        </article>
        <article class="card">
          <h3>Opportunity qualification</h3>
          <p>Score opportunities against trade fit, contract size, risk, insurance, and capacity before your team burns hours.</p>
        </article>
        <article class="card">
          <h3>Proposal support</h3>
          <p>Turn raw bid packages into summaries, compliance matrices, missing-item lists, and draft narrative structure.</p>
        </article>
        <article class="card card-cta">
          <h3>Ready to compare your current process?</h3>
          <p>Email a short description of your trade, target agencies, and where your bid process slows down.</p>
          <p><a class="btn btn-sm" href="mailto:contact@biddeskautopilot.com?subject=Biddesk%20Autopilot%20Inquiry">Contact Biddesk</a></p>
        </article>
      </div>
    </section>

    <section class="section section-alt" id="how">
      <div class="container">
        <p class="section-label">How it works</p>
        <h2>A practical workflow for busy contractors</h2>
        <div class="steps">
          <div class="step"><span>01</span><div><h3>Observe</h3><p>Monitor target portals and capture new notices, due dates, and addenda.</p></div></div>
          <div class="step"><span>02</span><div><h3>Score</h3><p>Check fit against client profile, keywords, exclusions, and risk thresholds.</p></div></div>
          <div class="step"><span>03</span><div><h3>Extract</h3><p>Pull scope, insurance, bonding, meetings, forms, and submission requirements into a usable summary.</p></div></div>
          <div class="step"><span>04</span><div><h3>Draft</h3><p>Prepare compliance-first proposal support artifacts for review before anything client-facing is finalized.</p></div></div>
        </div>
      </div>
    </section>

    <section class="section container">
      <p class="section-label">Why Biddesk</p>
      <h2>Built for operators, not theater</h2>
      <div class="grid cards-2">
        <article class="card">
          <h3>Compliance-first</h3>
          <p>Every draft starts from extracted requirements, not wishful marketing copy.</p>
        </article>
        <article class="card">
          <h3>Approval-gated</h3>
          <p>No client-facing final package moves forward without explicit human approval.</p>
        </article>
        <article class="card">
          <h3>Chat-native operations</h3>
          <p>Fast summaries, status checks, and review-ready outputs designed for real decision-making.</p>
        </article>
        <article class="card">
          <h3>San Diego focus</h3>
          <p>Purpose-built around the procurement habits and portals local contractors actually deal with.</p>
        </article>
      </div>
    </section>

    <section class="section section-alt" id="faq">
      <div class="container faq-wrap">
        <div>
          <p class="section-label">FAQ</p>
          <h2>Common questions</h2>
        </div>
        <div class="faq-list">
          <details>
            <summary>Does this submit bids automatically?</summary>
            <p>No. Phase 1 is built around human review and approval before any client-facing submission or delivery.</p>
          </details>
          <details>
            <summary>What kinds of contractors is this for?</summary>
            <p>Teams that want better visibility into public opportunities and a faster path from notice to qualified response package.</p>
          </details>
          <details>
            <summary>Can this work with my existing proposal process?</summary>
            <p>Yes. The system is designed to feed summaries, compliance matrices, and draft materials into an existing estimator or proposal workflow.</p>
          </details>
        </div>
      </div>
    </section>

    <section class="section container" id="contact">
      <div class="contact-box">
        <div>
          <p class="section-label">Contact</p>
          <h2>Want to see the workflow?</h2>
          <p>Start with a quick intro. We can review your trade focus, target agencies, and where bid response time is getting lost today.</p>
        </div>
        <div class="contact-actions">
          <a class="btn" href="mailto:contact@biddeskautopilot.com?subject=Biddesk%20Autopilot%20Inquiry">contact@biddeskautopilot.com</a>
          <p class="contact-note">Or visit the contact page to see the best information to include.</p>
        </div>
      </div>
    </section>
  </main>

  <footer class="site-footer">
    <div class="container footer-inner">
      <div>
        <strong>Biddesk Autopilot</strong>
        <p class="footer-copy">Procurement support for contractors who need a faster path from opportunity discovery to review-ready draft materials.</p>
      </div>
      <div class="footer-links">
        <a href="/contact.html">Contact</a>
        <a href="/privacy.html">Privacy</a>
        <a href="/terms.html">Terms</a>
      </div>
    </div>
  </footer>
`;
