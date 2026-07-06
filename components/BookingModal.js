export default function BookingModal({ visible, onClose, onSubmit, success }) {
  if (!visible) {
    return null;
  }

  function handleSubmit(event) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const data = {
      name: formData.get("name"),
      email: formData.get("email"),
      date: formData.get("date"),
      time: formData.get("time"),
      message: formData.get("message"),
    };

    const subject = encodeURIComponent(`Consultation request from ${data.name}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\nPreferred date: ${data.date}\nPreferred time: ${data.time}\n\nMessage:\n${data.message || "(none provided)"}`
    );
    window.location.href = `mailto:kimhelenaestate@gmail.com?subject=${subject}&body=${body}`;

    onSubmit(data);
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/70 px-4 py-8 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Schedule a consultation"
    >
      <div className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-paper shadow-2xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-4 rounded-full bg-ink/10 p-3 text-ink transition hover:bg-ink/20 focus-ring z-10"
          aria-label="Close booking form"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-[1.15fr_0.85fr]">
          <div className="bg-forest p-10 text-paper">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-brass mb-4">
              Private consultation
            </p>
            <h2 className="font-display text-3xl md:text-4xl leading-tight">
              Let us arrange your tailored Seoul property tour.
            </h2>
            <p className="mt-6 text-paper/80 leading-7">
              Schedule a private viewing, ask about exclusive listings, or discuss an investment strategy with our local market specialists.
            </p>

            <div className="mt-10 space-y-3 text-sm">
              <p>
                <span className="font-semibold">Office hours:</span> Mon–Fri, 9am–7pm
              </p>
              <p>
                <span className="font-semibold">Response time:</span> under 1 business hour
              </p>
              <p>
                <span className="font-semibold">No commitment:</span> only a personal consultation.
              </p>
            </div>
          </div>

          <div className="p-8">
            {success ? (
              <div className="rounded-3xl border border-forest/15 bg-forest/5 p-10 text-center">
                <p className="font-mono text-xs uppercase tracking-[0.3em] text-forest/70 mb-4">
                  Request sent
                </p>
                <h3 className="font-display text-2xl text-ink mb-4">
                  Almost done — check your email app
                </h3>
                <p className="text-ink/70">
                  We opened your email app with your consultation request pre-filled.
                  Please hit send there to reach us — nothing sends automatically from this page.
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  className="mt-8 inline-flex rounded-full bg-forest px-8 py-3 text-sm font-semibold uppercase tracking-widest text-paper transition hover:bg-forest-dark focus-ring"
                >
                  Close
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div>
                  <label className="block text-sm font-semibold text-ink/80">
                    Full name
                  </label>
                  <input
                    name="name"
                    required
                    className="mt-3 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink/80">
                    Email address
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    className="mt-3 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-sm font-semibold text-ink/80">
                      Preferred date
                    </label>
                    <input
                      type="date"
                      name="date"
                      required
                      className="mt-3 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-ink/80">
                      Preferred time
                    </label>
                    <input
                      type="time"
                      name="time"
                      required
                      className="mt-3 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-ink/80">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows="4"
                    className="mt-3 w-full rounded-2xl border border-ink/10 bg-paper px-4 py-3 text-sm text-ink outline-none transition focus:border-forest focus:ring-2 focus:ring-forest/20"
                    placeholder="Tell us what you are looking for"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-forest px-6 py-3 text-sm font-mono uppercase tracking-widest text-paper transition hover:bg-forest-dark focus-ring"
                >
                  Confirm booking
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}