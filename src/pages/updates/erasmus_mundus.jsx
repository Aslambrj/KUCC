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

const registrationClassName =
  "inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-blue-800 px-6 py-3 text-center font-semibold text-white shadow-sm transition-colors hover:bg-blue-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-800 sm:w-auto";

const ErasmusMundus = () => {
  return (
    <article className="min-w-0 bg-slate-50 px-0 py-3 text-slate-700 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <header className="border-b border-slate-200 p-4 sm:p-8 lg:p-10">
          <p className="mb-3 text-lg font-semibold leading-snug text-blue-800 sm:mb-4 sm:text-2xl">
            Erasmus Mundus Scholarship · Webinar
          </p>
          <h1 className="max-w-4xl break-words text-xl font-bold leading-snug text-blue-950 sm:text-3xl sm:leading-tight lg:text-4xl">
            From Khulna University to the World: Exploring Global Opportunities
            Through the Erasmus Mundus Scholarship Journey
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-relaxed sm:text-lg">
            Khulna University students aspiring to pursue higher education abroad
            are invited to join an informative session on the Erasmus Mundus
            Scholarship Programme.
          </p>
          <div className="mt-6 flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            <p className="text-sm text-slate-600">For Khulna University students</p>
          </div>
        </header>

        <div className="grid min-w-0 grid-cols-1 items-start gap-6 p-4 sm:gap-8 sm:p-8 lg:grid-cols-2 lg:gap-10 lg:p-10">
          <div className="min-w-0 space-y-6">
            <figure className="overflow-hidden rounded-xl border border-slate-200 bg-white">
              <a
                href={posterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-blue-800"
              >
                <img
                  src={posterUrl}
                  alt="Erasmus Mundus Scholarship webinar event poster with registration QR code"
                  className="block h-auto w-full object-contain"
                  decoding="async"
                />
                <span className="sr-only">Open the original poster in a new tab</span>
              </a>
              <figcaption className="border-t border-slate-200 px-4 py-3 text-sm leading-relaxed text-slate-600">
                Scan the QR code to register, or select the poster to view it at
                its original size in a new tab.
              </figcaption>
            </figure>

            <section className="rounded-xl border border-blue-100 bg-blue-50 p-4 sm:p-6">
              <h2 className="text-xl font-bold text-blue-950">Event details</h2>
              <dl className="mt-5 space-y-4 text-sm leading-relaxed sm:text-base">
                <div>
                  <dt className="font-semibold text-slate-600">Date</dt>
                  <dd className="mt-1 font-medium text-blue-950">
                    <time dateTime="2026-12-19">Saturday, 19 December 2026</time>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-600">Time</dt>
                  <dd className="mt-1 font-medium text-blue-950">
                    <time dateTime="2026-12-19T21:00:00+06:00">
                      09:00 PM (Bangladesh Standard Time)
                    </time>
                  </dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-600">Platform</dt>
                  <dd className="mt-1 font-medium text-blue-950">Google Meet</dd>
                </div>
                <div>
                  <dt className="font-semibold text-slate-600">Audience</dt>
                  <dd className="mt-1 font-medium text-blue-950">Khulna University Students</dd>
                </div>
              </dl>
            </section>
          </div>

          <div className="min-w-0 space-y-8">
            <section>
              <h2 className="text-xl font-bold text-blue-950 sm:text-2xl">About the session</h2>
              <div className="mt-4 space-y-4 leading-relaxed">
                <p>
                  Khulna University Career Club, in collaboration with The Office
                  of International Affairs, Khulna University, is pleased to
                  announce this exclusive webinar.
                </p>
                <p>
                  The session aims to provide students with an overview of the
                  Erasmus Mundus Scholarship Programme, its associated
                  opportunities, and the prospects of pursuing postgraduate
                  studies at leading European universities.
                </p>
              </div>
            </section>

            <section className="border-t border-slate-200 pt-6">
              <h2 className="text-xl font-bold text-blue-950 sm:text-2xl">Session highlights</h2>
              <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed marker:text-blue-800">
                {highlights.map((highlight) => (
                  <li key={highlight} className="pl-1">{highlight}</li>
                ))}
              </ul>
            </section>

            <section className="border-t border-slate-200 pt-6">
              <h2 className="text-xl font-bold text-blue-950 sm:text-2xl">Organizers</h2>
              <dl className="mt-4 space-y-4 leading-relaxed">
                <div>
                  <dt className="text-sm font-semibold text-slate-600">Organized by</dt>
                  <dd className="mt-1 font-semibold text-blue-950">Khulna University Career Club</dd>
                </div>
                <div>
                  <dt className="text-sm font-semibold text-slate-600">In collaboration with</dt>
                  <dd className="mt-1 font-semibold text-blue-950">
                    The Office of International Affairs, Khulna University
                  </dd>
                </div>
              </dl>
            </section>
          </div>
        </div>

        <section className="border-t border-slate-200 bg-slate-50 p-4 sm:p-8 lg:p-10">
          <h2 className="text-xl font-bold text-blue-950 sm:text-2xl">Take the next step in your academic journey</h2>
          <p className="mt-3 max-w-3xl leading-relaxed">
            Interested participants can register through the Google Form or scan
            the QR code available on the event poster. All interested Khulna
            University students are encouraged to take advantage of this session.
          </p>
          <div className="mt-5">
            <a
              href={registrationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={registrationClassName}
            >
              Register Now
              <span className="sr-only"> (Google Form, opens in a new tab)</span>
            </a>
          </div>
          <p className="mt-6 max-w-3xl text-sm leading-relaxed text-slate-600">
            Khulna University Career Club remains committed to facilitating
            students&apos; access to global academic opportunities and supporting
            their pursuit of higher education.
          </p>
         
        </section>
      </div>
    </article>
  );
};

export default ErasmusMundus;
