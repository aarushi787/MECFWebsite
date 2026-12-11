import { FormEvent, useEffect, useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle, Phone, Mail, MapPin, Clock, Building2, User, ChevronRight } from 'lucide-react';
import { OPERATIONS_TEAM } from '../data/konkData';

interface ContactPageProps {
  onNavigate?: (pageId: string) => void;
  preselectedNote?: string;
}

export function ContactPage({ onNavigate, preselectedNote }: ContactPageProps) {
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
      <section className="bg-[#F8FAFC] pt-12 pb-14 border-b border-[#E2E8F0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <nav className="flex items-center gap-1.5 text-xs text-[#64748B] mb-6">
            <button
              type="button"
              onClick={() => onNavigate && onNavigate('home')}
              className="hover:text-[#B45309] transition-colors cursor-pointer"
            >
              Home
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-[#CBD5E1]" />
            <span className="text-[#4EAE87] font-medium">Contact</span>
          </nav>
          <span className="text-xs font-bold uppercase tracking-wider text-[#B45309]">
            Book A Facility
          </span>
          <h1 className="mt-2 text-3xl sm:text-5xl font-extrabold text-[#0F172A] max-w-4xl leading-tight">
            Discuss Your Test Requirements With Us
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#475569] max-w-2xl leading-relaxed">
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
            <div className="lg:col-span-7">
              <span className="text-xs font-medium tracking-[0.16em] uppercase text-[#475569]">
                Enquire Us
              </span>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#0F172A]">
                Chamber Slot &amp; Testing Enquiry
              </h2>
              <p className="mt-2 text-sm text-[#475569]">
                Our Pune test coordination team responds within 24 business hours with chamber availability and a pay-per-use rate quote.
              </p>

              {submitted ? (
                <div className="mt-8 border border-[#B45309] bg-[#FFFFFF] p-8">
                  <div className="flex items-center gap-3 text-[#B45309]">
                    <CheckCircle2 className="h-6 w-6" />
                    <h3 className="font-display text-xl font-bold text-[#0F172A]">
                      Your email app should now be open
                    </h3>
                  </div>
                  <p className="mt-3 text-sm text-[#475569] leading-relaxed">
                    Thank you, <strong className="text-[#0F172A]">{name}</strong>. We've pre-filled an email to our
                    team with your request for <strong className="text-[#0F172A]">{chamberType}</strong> — please hit
                    send from your mail app to complete it. Our Pune laboratory engineering team will then reply to{' '}
                    <span className="font-mono text-[#B45309]">{email}</span> or call{' '}
                    <span className="font-mono text-[#B45309]">{phone || 'your phone'}</span> with chamber availability
                    and official quotation.
                  </p>
                  <p className="mt-3 text-xs text-[#475569]">
                    For urgent bookings, call Pratik Pardeshi directly at{' '}
                    <a href="tel:+919975606686" className="font-mono text-[#B45309] font-bold">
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
                    className="mt-6 rounded-lg border border-[#B45309] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#B45309]/10 transition-colors cursor-pointer"
                  >
                    Submit Another Request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono uppercase text-[#475569] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Rajesh Sharma"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm text-[#0F172A] outline-none focus:border-[#B45309]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#475569] mb-1">
                      Official Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. rsharma@company.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm text-[#0F172A] outline-none focus:border-[#B45309]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#475569] mb-1">
                      Phone / Mobile *
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g. +91 98765 43210"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm font-mono text-[#0F172A] outline-none focus:border-[#B45309]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase text-[#475569] mb-1">
                      Organization / Company
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Acme Tech Pvt Ltd"
                      value={organization}
                      onChange={(e) => setOrganization(e.target.value)}
                      className="w-full border border-[#D4D1C8] px-4 py-3 text-sm text-[#0F172A] outline-none focus:border-[#B45309]"
                    />
                  </div>

                  <div className="sm:col-span-2">
                    <label className="block text-xs font-mono uppercase text-[#475569] mb-1">
                      Target Laboratory / Chamber
                    </label>
                    <select
                      value={chamberType}
                      onChange={(e) => setChamberType(e.target.value)}
                      className="w-full border border-[#D4D1C8] bg-white px-4 py-3 text-sm text-[#0F172A] outline-none focus:border-[#B45309]"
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
                    <label className="block text-xs font-mono uppercase text-[#475569] mb-1">
                      Testing Standards, Sample Dimensions &amp; Remarks
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Specify your standards (e.g. CISPR 25, IEC 60601, MIL-STD), expected test duration, or special requirements..."
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      className="w-full border border-[#D4D1C8] p-4 text-sm text-[#0F172A] outline-none focus:border-[#B45309]"
                    />
                  </div>

                  {errorMsg && (
                    <div className="sm:col-span-2 flex items-center gap-2 border border-[#B45309] bg-[#B45309]/10 px-4 py-3 text-sm text-[#B45309]">
                      <AlertCircle className="h-4 w-4 shrink-0" />
                      <span>{errorMsg}</span>
                    </div>
                  )}

                  <div className="sm:col-span-2">
                    <button
                      type="submit"
                      className="w-full rounded-lg border border-[#B45309] bg-[#B45309] py-3.5 text-xs font-semibold uppercase tracking-wider text-[#0F172A] hover:bg-[#E3A772] transition-colors cursor-pointer flex items-center justify-center gap-2"
                    >
                      <span>Submit Testing Request</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Operations & Technical Team Contacts */}
            <div className="lg:col-span-5 space-y-8">
              <div className="border border-[#B45309] p-8 bg-[#FFFFFF]">
                <h3 className="font-display text-xl font-bold text-[#0F172A] mb-2">
                  Our Operations &amp; Technical Team
                </h3>
                <p className="text-xs text-[#475569] mb-6">
                  Direct contacts for lab chamber scheduling, test quotes, facility maintenance, and accounts.
                </p>

                <div className="space-y-6">
                  {OPERATIONS_TEAM.map((contact) => (
                    <div key={contact.name} className="border-b border-[#E2E8F0] pb-5 last:border-0 last:pb-0">
                      <div className="flex items-center justify-between">
                        <h4 className="font-display text-base font-bold text-[#0F172A]">
                          {contact.name}
                        </h4>
                        <span className="font-mono text-[10px] uppercase font-bold text-[#475569] bg-[#575652]/10 px-2 py-0.5">
                          {contact.role}
                        </span>
                      </div>
                      <p className="text-xs text-[#475569] mt-0.5">{contact.department}</p>

                      <div className="mt-2.5 flex flex-wrap gap-4 text-xs font-mono">
                        <a
                          href={`mailto:${contact.email}`}
                          className="text-[#0F172A] hover:text-[#B45309] hover:underline flex items-center gap-1.5"
                        >
                          <Mail className="h-3.5 w-3.5 text-[#475569]" />
                          <span>{contact.email}</span>
                        </a>
                        <a
                          href={`tel:${contact.phone.replace(/[^0-9+]/g, '')}`}
                          className="text-[#0F172A] hover:underline flex items-center gap-1.5 font-bold"
                        >
                          <Phone className="h-3.5 w-3.5 text-[#475569]" />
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
                  <MapPin className="h-5 w-5 text-[#475569] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-display text-base font-bold text-[#0F172A]">
                      MECF Common Facility Centre
                    </h4>
                    <p className="mt-1 text-xs text-[#475569] leading-relaxed">
                      Plot J/P-8, MIDC Bhosari, Telco Road,<br />
                      Ganesh Nagar, Pune – 411026, Maharashtra, India.
                    </p>
                    <p className="mt-2 text-xs text-[#475569]">
                      Landline: <a href="tel:02029970416" className="font-mono text-[#0F172A]">020 29970416</a>
                    </p>
                    <p className="mt-1 text-[11px] font-mono text-[#475569]">
                      Monday – Friday: 09:00 AM – 05:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
