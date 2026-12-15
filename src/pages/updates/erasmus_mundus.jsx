const registrationUrl = "https://forms.gle/HgCck67qVeKqwNPWA";
const posterUrl = "/assets/Erasmus_Mundus/Erasmus_Mundus.jpeg";

const highlights = [
  "Introduction to Erasmus Mundus Scholarships",
  "Eligibility Criteria and Application Process",
  "Preparing a Competitive Scholarship Application",
  "CV, Motivation Letter and Recommendation Letters",
  "Insights from Erasmus Mundus Scholars",
  "Practical Tips, Challenges and Personal Experiences",
  "Interactive Question and Answer Session",
];

// Namespaced styles avoid the site's global Bootstrap/Tailwind utility collisions.
const eventStyles = `
  .kucc-erasmus { width: 100%; min-width: 0; color: #334155; font-family: Arial, sans-serif; font-size: 15px; line-height: 1.65; text-align: left; }
  .kucc-erasmus *, .kucc-erasmus *::before, .kucc-erasmus *::after { box-sizing: border-box; }
  .kucc-erasmus h1, .kucc-erasmus h2, .kucc-erasmus p, .kucc-erasmus figure, .kucc-erasmus dl, .kucc-erasmus dd, .kucc-erasmus ul { margin: 0; }
  .kucc-erasmus .em-card { max-width: 1120px; margin: 0 auto; background: #fff; border: 1px solid #e2e8f0; border-radius: 16px; }
  .kucc-erasmus .em-header { padding: 20px 16px; border-bottom: 1px solid #e2e8f0; }
  .kucc-erasmus .em-eyebrow { margin-bottom: 12px; color: #1e40af; font-size: 18px; font-weight: 700; line-height: 1.4; }
  .kucc-erasmus h1 { max-width: 900px; color: #172554; font-size: 22px; font-weight: 700; line-height: 1.3; overflow-wrap: break-word; }
  .kucc-erasmus .em-subtitle { display: block; margin-top: 10px; font-size: 16px; font-weight: 500; line-height: 1.5; color: #475569; }
  .kucc-erasmus .em-intro { max-width: 800px; margin-top: 16px; }
  .kucc-erasmus .em-audience { margin-top: 12px; color: #475569; font-size: 13px; }
  .kucc-erasmus .em-layout { display: grid; grid-template-columns: minmax(0, 1fr); gap: 28px; padding: 16px; align-items: start; }
  .kucc-erasmus .em-column { min-width: 0; display: grid; gap: 24px; }
  .kucc-erasmus .em-poster { min-width: 0; border: 1px solid #e2e8f0; border-radius: 10px; overflow: hidden; }
  .kucc-erasmus .em-poster-link { display: block; }
  .kucc-erasmus .em-poster img { display: block; width: 100%; max-width: 100%; height: auto; object-fit: contain; }
  .kucc-erasmus figcaption { padding: 10px 12px; border-top: 1px solid #e2e8f0; font-size: 12px; line-height: 1.5; color: #64748b; }
  .kucc-erasmus h2 { font-size: 18px; line-height: 1.4; font-weight: 700; color: #172554; }
  .kucc-erasmus .em-details { min-width: 0; }
  .kucc-erasmus .em-details h2 { padding-bottom: 12px; border-bottom: 2px solid #dbeafe; }
  .kucc-erasmus .em-detail { padding: 13px 0; border-bottom: 1px solid #e2e8f0; }
  .kucc-erasmus dt { margin: 0 0 4px; font-size: 12px; line-height: 1.5; font-weight: 600; color: #64748b; }
  .kucc-erasmus dd { min-width: 0; color: #172554; font-size: 15px; font-weight: 600; line-height: 1.5; overflow-wrap: break-word; }
  .kucc-erasmus .em-secondary { display: block; margin-top: 2px; font-size: 13px; font-weight: 400; color: #475569; }
  .kucc-erasmus .em-section + .em-section { border-top: 1px solid #e2e8f0; padding-top: 24px; }
  .kucc-erasmus .em-section p { margin-top: 12px; }
  .kucc-erasmus .em-highlights { margin-top: 12px; padding-left: 19px; list-style: disc; }
  .kucc-erasmus .em-highlights li { padding-left: 2px; margin-top: 9px; }
  .kucc-erasmus .em-highlights li::marker { color: #1e40af; }
  .kucc-erasmus .em-organizers { display: grid; gap: 16px; margin-top: 14px; }
  .kucc-erasmus .em-organizers dd { font-weight: 500; }
  .kucc-erasmus .em-registration { padding: 20px 16px; background: #f8fafc; border-top: 1px solid #e2e8f0; border-radius: 0 0 16px 16px; }
  .kucc-erasmus .em-registration p { max-width: 800px; margin-top: 12px; }
  .kucc-erasmus .em-register { display: inline-flex; justify-content: center; align-items: center; min-height: 48px; width: 100%; margin-top: 20px; padding: 12px 24px; background: #1e40af; border: 1px solid #1e40af; border-radius: 8px; color: #fff; font-size: 15px; font-weight: 600; line-height: 1.5; text-decoration: none; }
  .kucc-erasmus .em-register:hover { background: #1e3a8a; color: #fff; }
  .kucc-erasmus a:focus-visible { outline: 3px solid #2563eb; outline-offset: 3px; }
  .kucc-erasmus .em-closing { font-size: 13px; color: #64748b; }
  .kucc-erasmus .em-sr-only { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip: rect(0,0,0,0); white-space: nowrap; border: 0; }
  @media (min-width: 640px) {
    .kucc-erasmus { font-size: 16px; }
    .kucc-erasmus .em-header, .kucc-erasmus .em-registration { padding: 28px; }
    .kucc-erasmus .em-layout { padding: 28px; gap: 32px; }
    .kucc-erasmus .em-eyebrow { font-size: 22px; }
    .kucc-erasmus h1 { font-size: 30px; }
    .kucc-erasmus .em-subtitle { font-size: 20px; }
    .kucc-erasmus h2 { font-size: 21px; }
    .kucc-erasmus .em-register { width: auto; min-width: 190px; }
  }
  @media (min-width: 1024px) {
    .kucc-erasmus .em-header, .kucc-erasmus .em-registration { padding: 36px; }
    .kucc-erasmus .em-layout { grid-template-columns: minmax(0, 1fr) minmax(0, 1fr); padding: 36px; gap: 36px; }
    .kucc-erasmus h1 { font-size: 34px; }
  }
`;

const ErasmusMundus = () => (
  <article className="kucc-erasmus">
    <style>{eventStyles}</style>
    <div className="em-card">
      <header className="em-header">
        <p className="em-eyebrow">Erasmus Mundus Scholarship · Webinar</p>
        <h1>
          From Khulna University to the World:
          <span className="em-subtitle">
            Exploring Global Opportunities Through the Erasmus Mundus Scholarship Journey
          </span>
        </h1>
        <p className="em-intro">
          Khulna University students aspiring to pursue higher education abroad
          are invited to join an informative session on the Erasmus Mundus
          Scholarship Programme.
        </p>
        <p className="em-audience">For Khulna University students</p>
      </header>

      <div className="em-layout">
        <div className="em-column">
          <figure className="em-poster">
            <a href={posterUrl} target="_blank" rel="noopener noreferrer" className="em-poster-link">
              <img src={posterUrl} alt="Erasmus Mundus Scholarship webinar event poster with registration QR code" decoding="async" />
              <span className="em-sr-only">Open the original poster in a new tab</span>
            </a>
            <figcaption>Tap the poster to view the original image and registration QR code in a new tab.</figcaption>
          </figure>

          <section className="em-details">
            <h2>Event details</h2>
            <dl>
              <div className="em-detail">
                <dt>Date</dt>
                <dd><time dateTime="2026-12-19">19 December 2026<span className="em-secondary">Saturday</span></time></dd>
              </div>
              <div className="em-detail">
                <dt>Time</dt>
                <dd><time dateTime="2026-12-19T21:00:00+06:00">09:00 PM<span className="em-secondary">Bangladesh Standard Time</span></time></dd>
              </div>
              <div className="em-detail"><dt>Platform</dt><dd>Google Meet</dd></div>
              <div className="em-detail"><dt>Audience</dt><dd>Khulna University Students</dd></div>
            </dl>
          </section>
        </div>

        <div className="em-column">
          <section className="em-section">
            <h2>About the session</h2>
            <p>
              Khulna University Career Club, in collaboration with The Office of
              International Affairs, Khulna University, is pleased to announce
              this exclusive webinar.
            </p>
            <p>
              The session aims to provide students with an overview of the Erasmus
              Mundus Scholarship Programme, its associated opportunities, and the
              prospects of pursuing postgraduate studies at leading European universities.
            </p>
          </section>
          <section className="em-section">
            <h2>Session highlights</h2>
            <ul className="em-highlights">
              {highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}
            </ul>
          </section>
          <section className="em-section">
            <h2>Organizers</h2>
            <dl className="em-organizers">
              <div><dt>Organized by</dt><dd>Khulna University Career Club</dd></div>
              <div><dt>In collaboration with</dt><dd>The Office of International Affairs, Khulna University</dd></div>
            </dl>
          </section>
        </div>
      </div>

      <section className="em-registration">
        <h2>Take the next step in your academic journey</h2>
        <p>
          Interested participants can register through the Google Form or scan
          the QR code available on the event poster. All interested Khulna
          University students are encouraged to take advantage of this session.
        </p>
        <a href={registrationUrl} target="_blank" rel="noopener noreferrer" className="em-register">
          Register Now<span className="em-sr-only"> (Google Form, opens in a new tab)</span>
        </a>
        <p className="em-closing">
          Khulna University Career Club remains committed to facilitating students&apos;
          access to global academic opportunities and supporting their pursuit of higher education.
        </p>
      </section>
    </div>
  </article>
);

export default ErasmusMundus;
