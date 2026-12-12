import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Phone, Mail, MapPin, Clock, Building2, User, ChevronRight } from 'lucide-react';
import { OPERATIONS_TEAM } from '../data/konkData';
import { useReveal, useStaggerReveal } from '../engine/reveal';

interface ContactPageProps {
  onNavigate?: (pageId: string) => void;
  preselectedNote?: string;
}

export function ContactPage({ onNavigate, preselectedNote }: ContactPageProps) {
  const formColRef = useReveal<HTMLDivElement>({ y: 20 });
  const sideColRef = useReveal<HTMLDivElement>({ y: 20, delay: 0.1 });
  const teamListRef = useStaggerReveal<HTMLDivElement>('[data-reveal-item]', { y: 14, stagger: 0.06 });

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [organization, setOrganization] = useState('');
  const [chamberType, setChamberType] = useState('10m Semi-Anechoic Chamber (EMC/EMI)');
  const [message, setMessage] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (preselectedNote) {
      setMessage((prev) => (prev.trim() ? prev : `Testing quote request: ${preselectedNote}`));
    }
  }, [preselectedNote]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter your full name and a valid official email address.');
      return;
    }
    setErrorMsg('');

    const subject = `Testing Enquiry: ${chamberType}`;
    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone || 'Not provided'}`,
      `Organization: ${organization || 'Not provided'}`,
      `Target Laboratory / Chamber: ${chamberType}`,
      '',
      'Testing Standards, Sample Dimensions & Remarks:',
      message.trim() || 'Not provided',
    ].join('\n');

    window.location.href = `mailto:gm@mecf.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSubmitted(true);
  };

  return (
    <div className="pb-16">
      {/* Header Banner with Breadcrumbs */}
      <section className="bg-[#0F1E36] pt-12 pb-14 border-b border-[#0F1E36]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-white/55 mb-6">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('home')}
              className="hover:text-[#1E3A63] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#C89446] font-medium">Contact</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#C89446]">
            Book A Facility
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-white max-w-4xl leading-tight">
            Discuss Your Test Requirements With Us
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/75 max-w-2xl leading-relaxed">
            Book a chamber slot on a pay-per-use basis, open to every industry, MSME, startup
            and institution. Direct access to lab chamber scheduling, facility operations, and
            executive leadership.
          </p>
        </div>
      </section>

      {/* Main Grid: Form on Left, Contact Details on Right */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            {/* Form Column */}
            <div ref={formColRef} className="lg:col-span-7">
              <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#667085]">
                Enquire Us
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0F1E36]">
                Chamber Slot &amp; Testing Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#667085]">
                Our Pune test coordination team responds within 24 business hours with chamber availability and a pay-per-use rate quote.
              </p>

              {submitted ? (
                <div className="mt-8 border border-[#1E3A63] bg-[#FFFFFF] p-8">
                  <div className="flex items-center gap-3 text-[#1E3A63]">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-display text-xl font-bold text-[#0F1E36]">
                      Your email app should now be open
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-[#667085] leading-relaxed">
                    Thank you, <strong className="text-[#0F1E36]">{name}</strong>. We've pre-filled an email to our
                    team with your request for <strong className="text-[#0F1E36]">{chamberType}</strong> — please hit
                    send from your mail app to complete it. Our Pune laboratory engineering team will then reply to{' '}
                    <span className="font-mono text-[#1E3A63]">{email}</span> or call{' '}
                    <span className="font-mono text-[#1E3A63]">{phone || 'your phone'}</span> with chamber availability
                    and official quotation.
                  </p>
                  <p className="mt-3 text-xs text-[#667085]">
                    For urgent bookings, call Pratik Pardeshi directly at{' '}
                    <a href="tel:+919975606686" className="font-mono text-[#1E3A63] font-bold">
                      +91 99756 06686
                    </a>.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setName('');
                      setEmail('');
                      setPhone('');
                      setOrganization('');
                      setMessage('');
                    }}
                    className="mt-6 rounded-lg border border-[#1E3A63] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F1E36] hover:bg-[#1E3A63]/10 transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#667085] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm text-[#0F1E36] outline-none focus:border-[#1E3A63]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#667085] mb-1">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rsharma@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm text-[#0F1E36] outline-none focus:border-[#1E3A63]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#667085] mb-1">
                      Phone / Mobile *
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm font-mono text-[#0F1E36] outline-none focus:border-[#1E3A63]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#667085] mb-1">
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Tech Pvt Ltd"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm text-[#0F1E36] outline-none focus:border-[#1E3A63]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono uppercase text-[#667085] mb-1">
                      Target Laboratory / Chamber
                    </label>
                    <select
                      value={chamberType}
                      onChange={(e) => setChamberType(e.target.value)}
                      className="w-full border border-[#D4D1C8] bg-white px-4 py-3 text-sm text-[#0F1E36] outline-none focus:border-[#1E3A63]"
                    >
                      <option value="10m Semi-Anechoic Chamber (EMC/EMI)">10m Semi-Anechoic Chamber (9 kHz to 40 GHz)</option>
                      <option value="Climatic Environmental Chambers (-70°C to +180°C)">Climatic Environmental Chambers (-70°C to +180°C, 10%–98% RH)</option>
                      <option value="3.5-Ton Force Vibration Shaker (5 Hz – 3000 Hz)">3.5-Ton Force Vibration Shaker (5 Hz – 3000 Hz) &amp; Mechanical Shock</option>
                      <option value="Ingress Protection IPX1–IPX8 & IP5X/IP6X">Ingress Protection IPX1–IPX8 &amp; IP5X/IP6X Dust Chamber</option>
                      <option value="Product Safety Lab (IEC 60950, 61010, 62368, 60335)">Product Safety Lab (IEC 60950, 61010, 62368, 60335)</option>
                      <option value="Test & Measurement Rental (Cyronics)">Test &amp; Measurement Rental &amp; Pre-Compliance Probing (Cyronics)</option>
                      <option value="Ansys 3D EM Simulation & EDA (Design Centre)">Ansys 3D EM Simulation &amp; EDA Toolchains (Design Centre)</option>
                    </select>
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono uppercase text-[#667085] mb-1">
                      Testing Standards, Sample Dimensions &amp; Remarks
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Specify your standards (e.g. CISPR 25, IEC 60601, MIL-STD), expected test duration, or special requirements..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-[#D4D1C8] p-4 text-sm text-[#0F1E36] outline-none focus:border-[#1E3A63]"
                    />
                  </div>

                  {errorMsg && (
                    <div className="sm:col-span-2 flex items-center gap-2 border border-[#1E3A63] bg-[#1E3A63]/10 px-4 py-3 text-sm text-[#1E3A63]">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="group w-full rounded-lg border border-[#1E3A63] bg-[#1E3A63] py-3.5 text-xs font-semibold uppercase tracking-wider text-white hover:bg-[#2B4A78] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Submit Testing Request</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Operations & Technical Team Contacts */}
            <div ref={sideColRef} className="lg:col-span-5 space-y-8">
              <div className="border border-[#1E3A63] p-8 bg-[#FFFFFF]">
                <h3 className="font-display text-xl font-bold text-[#0F1E36] mb-2">
                  Our Operations &amp; Technical Team
                </h3>
                <p className="text-xs text-[#667085] mb-6">
                  Direct contacts for lab chamber scheduling, test quotes, facility maintenance, and accounts.
                </p>

                <div ref={teamListRef} className="space-y-6">
                  {OPERATIONS_TEAM.map((contact) => (
                    <div key={contact.name} data-reveal-item className="border-b border-[#DCE3EC] pb-5 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display text-base font-bold text-[#0F1E36]">
                          {contact.name}
                        </h4>
                        <span className="font-mono text-[10px] uppercase font-bold text-[#667085] bg-[#575652]/10 px-2 py-0.5">
                          {contact.role}
                        </span>
                      </div>
                      <p className="text-xs text-[#667085] mt-0.5">{contact.department}</p>

                      <div className="mt-2.5 flex flex-wrap gap-4 text-xs font-mono">
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-[#0F1E36] hover:text-[#1E3A63] hover:underline flex items-center gap-1.5"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#667085]" />
                          <span>{contact.email}</span>
                        </a>
                        <a
                          href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                          className="text-[#0F1E36] hover:underline flex items-center gap-1.5 font-bold"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#667085]" />
                          <span>{contact.phone}</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Physical Facility Location Card */}
              <div className="bg-white shadow-sm p-8">
                <div className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-[#667085] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0F1E36]">
                      MECF Common Facility Centre
                    </h4>
                    <p className="mt-1 text-xs text-[#667085] leading-relaxed">
                      MECF, J/P-8, MIDC Bhosari, Telco Road,<br />
                      Ganesh Nagar, Pune 411026, Maharashtra, India
                    </p>
                    <p className="mt-2 text-xs text-[#667085]">
                      Phone: <a href="tel:+912029970416" className="font-mono text-[#0F1E36] hover:text-[#1E3A63]">+91-20-29970416</a>
                    </p>
                    <p className="mt-1 text-xs text-[#667085]">
                      Email: <a href="mailto:ceo@mecf.in" className="text-[#0F1E36] hover:text-[#1E3A63]">ceo@mecf.in</a>
                    </p>
                    <p className="mt-1 text-[11px] font-mono text-[#667085]">
                      Monday – Friday: 09:00 AM – 05:00 PM IST
                    </p>
                  </div>
                </div>

                {/* Embedded Map centred on MIDC Bhosari, Pune */}
                <div className="mt-5 overflow-hidden border border-[#DCE3EC]">
                  <iframe
                    title="MECF MIDC Bhosari, Pune Location Map"
                    src="https://www.google.com/maps?q=MIDC+Bhosari+Telco+Road+Pune+411026&output=embed"
                    className="h-56 w-full border-0"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
