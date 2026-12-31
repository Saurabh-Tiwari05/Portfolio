
import { useRef } from "react";

export function PrivacyNotice() {
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openDialog = () => {
    dialogRef.current?.showModal();
  };

  const closeDialog = () => {
    dialogRef.current?.close();
  };

  return (
    <>
      <button
        type="button"
        onClick={openDialog}
        className="
          min-h-[44px] px-2
          font-mono text-xs
          text-text-light-muted
          transition-colors
          hover:text-accent
          focus-visible:outline
          focus-visible:outline-accent
        "
      >
        Privacy
      </button>

      <dialog
        ref={dialogRef}
        aria-labelledby="privacy-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeDialog();
          }
        }}
        className="
          fixed inset-0 m-auto
          w-[calc(100%-2rem)] max-w-xl
          max-h-[85dvh] overflow-y-auto
          rounded-2xl
          border border-accent/20
          bg-bg-dark-card
          p-6 sm:p-8
          text-text-light
          shadow-2xl
          backdrop:bg-black/70
          backdrop:backdrop-blur-sm
        "
      >
        <div className="mb-6 flex items-center justify-between gap-4">
          <h2
            id="privacy-title"
            className="font-serif text-2xl font-bold"
          >
            Privacy Notice
            <span className="text-accent">.</span>
          </h2>

          <button
            type="button"
            onClick={closeDialog}
            aria-label="Close privacy notice"
            className="
              grid h-11 w-11 shrink-0
              place-items-center rounded-full
              border border-accent/20
              text-xl text-accent
              transition-colors
              hover:bg-accent/10
            "
          >
            ×
          </button>
        </div>

        <div className="space-y-5 text-sm leading-relaxed text-text-light-muted">
          <p>
            This portfolio uses limited technical data to
            understand website usage, improve performance,
            prevent abuse and respond to messages.
          </p>

          <section>
            <h3 className="mb-2 font-semibold text-text-light">
              01. Browser Storage
            </h3>
            <p>
              Local storage remembers your theme preference
              and a randomly generated browser identifier.
              The identifier helps prevent duplicate visitor
              counts within a 24-hour period.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-semibold text-text-light">
              02. Visitor Counter
            </h3>
            <p>
              Upstash Redis stores visitor counts and hashed
              browser identifiers. Hashed network identifiers
              are also used for API rate limiting. The public
              counter estimates browser visits, not unique
              individuals.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-semibold text-text-light">
              03. Analytics &amp; Performance
            </h3>
            <p>
              Vercel Web Analytics and Speed Insights are used
              to measure website traffic, device characteristics
              and performance metrics when enabled.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-semibold text-text-light">
              04. Contact Form
            </h3>
            <p>
              Information submitted through the contact form
              is processed through our server-side contact API and EmailJS
and delivered to my email inbox
              for communication and responding to inquiries.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-semibold text-text-light">
              05. Third-Party Services
            </h3>
            <p>
              This website uses Vercel, Upstash, EmailJS
              and Google Fonts. These services may process
              technical information according to their own
              privacy policies.
            </p>
          </section>

          <section>
            <h3 className="mb-2 font-semibold text-text-light">
              06. Your Choices
            </h3>
            <p>
              You can clear or restrict browser storage through
              your browser settings. For privacy-related
              questions, contact:
            </p>

            <a
              href="mailto:saurabh.tiwari.techdev@gmail.com"
              className="mt-2 inline-block break-all text-accent hover:underline"
            >
              saurabh.tiwari.techdev@gmail.com
            </a>
          </section>

          <p className="border-t border-accent/15 pt-4 font-mono text-xs">
            Last updated: December 2026
          </p>
        </div>
      </dialog>
    </>
  );
}

