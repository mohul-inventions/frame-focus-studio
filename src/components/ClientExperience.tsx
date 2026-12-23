import React, { useState } from 'react';
import { Calendar, CheckCircle2, MessageCircle, Send } from 'lucide-react';
import { MagneticButton } from './MagneticButton';

type EnquiryType = 'Photoshoot' | 'Wedding Enquiry' | 'Portfolio Enquiry';

export const ClientExperience: React.FC = () => {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>('Wedding Enquiry');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Chennai');
  const [eventDate, setEventDate] = useState('');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const whatsappMessage = encodeURIComponent(
    `Vanakkam FRAME / FOCUS! I would like to make a ${enquiryType} (${city}${
      eventDate ? `, Date: ${eventDate}` : ''
    }). Looking forward to creating something timeless.`
  );
  const whatsappUrl = `https://wa.me/919840012345?text=${whatsappMessage}`;

  const handleSelectType = (type: EnquiryType) => {
    setEnquiryType(type);
    setSubmitted(false);
    document.getElementById('enquiry-form')?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-[#080808] py-20 md:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 md:px-12">
        {/* Heading & Quick Actions */}
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <span className="font-sans text-xs tracking-[0.35em] text-[#C5A46D] uppercase">
              Client Experience · Tamil Nadu & Destination
            </span>
            <h2 className="mt-4 font-display text-4xl leading-[1.12] text-[#F5F2EC] sm:text-6xl">
              LET&apos;S CREATE SOMETHING{' '}
              <span className="italic text-[#C5A46D]">TIMELESS.</span>
            </h2>
            <p className="mt-6 font-sans text-sm leading-relaxed text-[#F5F2EC]/70">
              We accept a limited number of commissions each season across Chennai, Madurai, Coimbatore, Thanjavur, and destination venues so every story receives our complete creative devotion.
            </p>

            {/* Primary Action Buttons */}
            <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
              <MagneticButton
                type="button"
                onClick={() => handleSelectType('Photoshoot')}
                className="border border-[#C5A46D] bg-[#C5A46D] px-6 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#080808] uppercase transition hover:bg-[#d6b782]"
              >
                <Calendar className="mr-2 h-3.5 w-3.5" />
                Book a Photoshoot
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => handleSelectType('Wedding Enquiry')}
                className="border border-[#C5A46D]/50 px-6 py-3.5 font-sans text-xs tracking-[0.22em] text-[#F5F2EC] uppercase transition hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                Wedding Enquiry
              </MagneticButton>

              <MagneticButton
                type="button"
                onClick={() => handleSelectType('Portfolio Enquiry')}
                className="border border-[#F5F2EC]/20 px-6 py-3.5 font-sans text-xs tracking-[0.22em] text-[#F5F2EC]/80 uppercase transition hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                Portfolio Enquiry
              </MagneticButton>
            </div>

            {/* Direct Channels */}
            <div className="mt-8 flex flex-wrap gap-4 border-t border-[#F5F2EC]/10 pt-8">
              <MagneticButton
                asAnchor
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#C5A46D]/40 bg-[#171717] px-5 py-3 font-sans text-xs tracking-[0.2em] text-[#F5F2EC] uppercase transition hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <MessageCircle className="h-4 w-4 text-[#C5A46D]" />
                WhatsApp Contact
              </MagneticButton>

              <MagneticButton
                asAnchor
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#F5F2EC]/15 bg-[#171717] px-5 py-3 font-sans text-xs tracking-[0.2em] text-[#F5F2EC] uppercase transition hover:border-[#C5A46D] hover:text-[#C5A46D]"
              >
                <svg
                  className="h-4 w-4 text-[#C5A46D]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
                Instagram Gallery
              </MagneticButton>
            </div>
          </div>

          {/* Interactive Enquiry Form */}
          <div className="lg:col-span-7">
            <form
              id="enquiry-form"
              onSubmit={handleSubmit}
              className="border border-[#C5A46D]/25 bg-[#171717] p-6 sm:p-10"
            >
              <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-[#F5F2EC]/10 pb-5">
                <div>
                  <span className="font-sans text-[11px] tracking-[0.26em] text-[#C5A46D] uppercase">
                    Studio Concierge
                  </span>
                  <h3 className="mt-1 font-display text-2xl text-[#F5F2EC]">
                    {enquiryType}
                  </h3>
                </div>
                <div className="flex gap-2">
                  {(['Photoshoot', 'Wedding Enquiry', 'Portfolio Enquiry'] as EnquiryType[]).map(
                    (t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setEnquiryType(t);
                          setSubmitted(false);
                        }}
                        className={`px-3 py-1.5 font-sans text-[10px] tracking-[0.16em] uppercase transition ${
                          enquiryType === t
                            ? 'bg-[#C5A46D] text-[#080808] font-semibold'
                            : 'border border-[#F5F2EC]/15 text-[#F5F2EC]/60 hover:text-[#F5F2EC]'
                        }`}
                      >
                        {t.replace(' Enquiry', '')}
                      </button>
                    )
                  )}
                </div>
              </div>

              {submitted ? (
                <div className="flex flex-col items-start gap-4 py-8">
                  <CheckCircle2 className="h-10 w-10 text-[#C5A46D]" />
                  <h4 className="font-display text-3xl text-[#F5F2EC]">
                    Your Story Is In Motion, {name}.
                  </h4>
                  <p className="font-sans text-sm leading-relaxed text-[#F5F2EC]/70">
                    Thank you for reaching out for your <span className="text-[#C5A46D]">{enquiryType}</span> in {city}. Our creative director will connect with you on {phone} within 24 hours.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-[#C5A46D] bg-[#C5A46D] px-5 py-2.5 font-sans text-xs font-medium tracking-[0.2em] text-[#080808] uppercase"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Continue on WhatsApp
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="border border-[#F5F2EC]/20 px-5 py-2.5 font-sans text-xs tracking-[0.2em] text-[#F5F2EC]/75 uppercase"
                    >
                      Send Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block font-sans text-[11px] tracking-[0.2em] text-[#F5F2EC]/65 uppercase">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Karthik & Divya"
                      className="w-full border border-[#F5F2EC]/15 bg-[#080808] px-4 py-3 font-sans text-sm text-[#F5F2EC] placeholder:text-[#F5F2EC]/30 focus:border-[#C5A46D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-sans text-[11px] tracking-[0.2em] text-[#F5F2EC]/65 uppercase">
                      Phone / WhatsApp *
                    </label>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98400 00000"
                      className="w-full border border-[#F5F2EC]/15 bg-[#080808] px-4 py-3 font-sans text-sm text-[#F5F2EC] placeholder:text-[#F5F2EC]/30 focus:border-[#C5A46D] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-2 block font-sans text-[11px] tracking-[0.2em] text-[#F5F2EC]/65 uppercase">
                      City / Venue
                    </label>
                    <select
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full border border-[#F5F2EC]/15 bg-[#080808] px-4 py-3 font-sans text-sm text-[#F5F2EC] focus:border-[#C5A46D] focus:outline-none"
                    >
                      <option value="Chennai">Chennai</option>
                      <option value="Madurai">Madurai</option>
                      <option value="Coimbatore">Coimbatore</option>
                      <option value="Thanjavur">Thanjavur</option>
                      <option value="Trichy">Tiruchirappalli</option>
                      <option value="Pondicherry">Pondicherry</option>
                      <option value="Destination">Destination Wedding</option>
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block font-sans text-[11px] tracking-[0.2em] text-[#F5F2EC]/65 uppercase">
                      Preferred Date
                    </label>
                    <input
                      type="date"
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="w-full border border-[#F5F2EC]/15 bg-[#080808] px-4 py-3 font-sans text-sm text-[#F5F2EC] focus:border-[#C5A46D] focus:outline-none"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="mb-2 block font-sans text-[11px] tracking-[0.2em] text-[#F5F2EC]/65 uppercase">
                      Tell Us About Your Vision
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Ceremony details, mood, or studio requirements..."
                      className="w-full border border-[#F5F2EC]/15 bg-[#080808] px-4 py-3 font-sans text-sm text-[#F5F2EC] placeholder:text-[#F5F2EC]/30 focus:border-[#C5A46D] focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-col items-stretch justify-between gap-4 pt-2 sm:col-span-2 sm:flex-row sm:items-center">
                    <span className="font-sans text-xs text-[#F5F2EC]/50">
                      Private consultation · Response within 24 hrs
                    </span>
                    <MagneticButton
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 border border-[#C5A46D] bg-[#C5A46D] px-7 py-3.5 font-sans text-xs font-medium tracking-[0.22em] text-[#080808] uppercase transition hover:bg-[#d6b782] sm:w-auto"
                    >
                      <span>Request Dates</span>
                      <Send className="h-3.5 w-3.5" />
                    </MagneticButton>
                  </div>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
