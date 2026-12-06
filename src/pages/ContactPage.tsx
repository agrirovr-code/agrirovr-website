import { FormEvent, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Radio } from 'lucide-react';
import { Footer } from '@/components/layout/Footer';
import { Nav } from '@/components/layout/Nav';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { contactDetails, inquiryTypes } from '@/content/contact';
import { supabase } from '@/lib/supabase';

function buildEnquiryMailtoUrl(fields: {
  fullName: string;
  email: string;
  organization: string;
  inquiryType: string;
  subject: string;
  message: string;
}): string {
  const emailSubject = `[AgriRovr Enquiry] ${fields.subject || fields.inquiryType}`;
  const bodyLines = [
    `Name: ${fields.fullName}`,
    `Work email: ${fields.email}`,
    fields.organization ? `Organization: ${fields.organization}` : null,
    `Inquiry type: ${fields.inquiryType}`,
    '',
    fields.message,
  ].filter((line): line is string => line !== null);

  return `mailto:${contactDetails.email}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
}

export function ContactPage() {
  const [sent, setSent] = useState(false);
  const [usedMailto, setUsedMailto] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    setLoading(true);
    const form = new FormData(event.currentTarget);
    const fullName = String(form.get('fullName') ?? '').trim();
    const email = String(form.get('email') ?? '').trim();
    const organization = String(form.get('organization') ?? '').trim();
    const inquiryType = String(form.get('inquiryType') ?? '').trim();
    const subject = String(form.get('subject') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();

    if (supabase) {
      const { error: submitError } = await supabase.from('contact_submissions').insert({
        full_name: fullName,
        work_email: email,
        organization: organization || null,
        inquiry_type: inquiryType,
        subject: subject || null,
        message,
      });

      if (!submitError) {
        setUsedMailto(false);
        setSent(true);
        event.currentTarget.reset();
        setLoading(false);
        return;
      }
    }

    const mailtoUrl = buildEnquiryMailtoUrl({
      fullName,
      email,
      organization,
      inquiryType,
      subject,
      message,
    });
    window.location.href = mailtoUrl;
    setUsedMailto(true);
    setSent(true);
    event.currentTarget.reset();
    setLoading(false);
  }

  return (
    <>
      <Nav page="contact" />
      <main className="page-main contact-page">
        <section className="page-hero contact-hero">
          <div className="container">
            <h1>
              Let's grow something
              <br />
              <span className="accent-teal">intelligent.</span>
            </h1>
            <p>
              Have a farming challenge, a research idea, a potential partnership, or an interest in
              agricultural automation? We'd love to hear from you.
            </p>
          </div>
        </section>

        <section className="contact-section">
          <div className="container contact-grid">
            <div className="contact-info">
              <Eyebrow>Connect with AgriRovr</Eyebrow>
              <h2>
                Bring us
                <br />
                <span className="muted">your question.</span>
              </h2>
              <p>
                Connect with us to explore how renewable energy, autonomous robotics, and farm
                intelligence could support your agricultural goals.
              </p>
              <div className="contact-lines">
                <div>
                  <span className="mono">EMAIL</span>
                  <a href={`mailto:${contactDetails.email}`}>{contactDetails.emailLabel}</a>
                </div>
                <div>
                  <span className="mono">AVAILABILITY</span>
                  <span>{contactDetails.availabilityLabel}</span>
                </div>
              </div>
              <div className="contact-signal">
                <Radio size={17} />
                <span>{contactDetails.signalText}</span>
                <i />
              </div>
              <div className="contact-location">
                <Eyebrow>Location</Eyebrow>
                <p>
                  {contactDetails.addressLines[0]}
                  <br />
                  {contactDetails.addressLines[1]}
                </p>
              </div>
            </div>

            <div className="form-wrap">
              {sent ? (
                <div className="success-state">
                  <span className="success-icon">
                    <Check />
                  </span>
                  <Eyebrow>Message received</Eyebrow>
                  <h2>
                    Thank you for
                    <br />
                    <span className="accent-teal">contacting AgriRovr.</span>
                  </h2>
                  <p>
                    {usedMailto ? (
                      <>
                        Your email client should open a pre-filled message to{' '}
                        <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>. If
                        it didn&apos;t open automatically, you can email us directly at{' '}
                        <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>.
                      </>
                    ) : (
                      "Your enquiry has been submitted. We'll be in touch as soon as possible."
                    )}
                  </p>
                  <a className="inline-link" href="#home">
                    Return home <ArrowRight size={16} />
                  </a>
                </div>
              ) : (
                <form onSubmit={submit}>
                  <div className="form-heading">
                    <span>01 — Your details</span>
                    <span className="mono">Required fields marked *</span>
                  </div>
                  <label>
                    Full name *
                    <input required name="fullName" minLength={2} placeholder="Your name" />
                  </label>
                  <label>
                    Work email *
                    <input
                      required
                      type="email"
                      name="email"
                      placeholder="you@company.com"
                    />
                  </label>
                  <label>
                    Organization
                    <input name="organization" placeholder="Company or institution" />
                  </label>
                  <label>
                    Inquiry type *
                    <select required name="inquiryType" defaultValue="">
                      <option value="" disabled>
                        Select a conversation type
                      </option>
                      {inquiryTypes.map((type) => (
                        <option key={type}>{type}</option>
                      ))}
                    </select>
                  </label>
                  <label>
                    Subject
                    <input name="subject" placeholder="How can we help?" />
                  </label>
                  <label>
                    Message *
                    <textarea
                      required
                      name="message"
                      minLength={10}
                      placeholder="Tell us a little about your idea or challenge..."
                      rows={5}
                    />
                  </label>
                  {error && <p className="form-error">{error}</p>}
                  <button className="button primary form-submit" disabled={loading}>
                    {loading ? 'Sending enquiry…' : 'Send enquiry'}
                    <ArrowUpRight size={17} />
                  </button>
                  <p className="form-note">
                    By submitting this form, you agree to be contacted about your enquiry.
                  </p>
                </form>
              )}
            </div>
          </div>
        </section>

        <section className="location-map">
          <div className="container">
            <div className="location-map-heading">
              <div>
                <Eyebrow>Location map</Eyebrow>
                <h2>
                  Find us in <span className="accent-teal">Sathyamangalam.</span>
                </h2>
              </div>
              <p>{contactDetails.mapSummary}</p>
            </div>
            <div className="map-frame">
              <iframe
                title={contactDetails.mapTitle}
                src={contactDetails.mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
