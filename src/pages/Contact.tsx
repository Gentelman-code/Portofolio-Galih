import { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import emailjs from '@emailjs/browser';
import { Mail, Phone, MapPin, Instagram, Globe, Linkedin, Dribbble, Send, ChevronDown, ChevronUp } from 'lucide-react';
import { SEOHelmet } from '../components/SEOHelmet';
import { SectionHeading } from '../components/SectionHeading';
import { LiquidGlassCard } from '../components/LiquidGlassCard';
import { useSplitText } from '../hooks/useSplitText';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { contactInfo as contactData, socialLinks as socialLinkData } from '../data/contact';

const EMAILJS_SERVICE_ID = 'service_o9ezthc';
const EMAILJS_TEMPLATE_ID = 'template_mlqbyg7'; // Ganti dengan Template ID dari EmailJS
const EMAILJS_PUBLIC_KEY = 'QJyhRCSHdC4Qf2HFW';   // Ganti dengan Public Key dari EmailJS

const socialIconMap: Record<string, React.ComponentType<{ size?: number }>> = {
  Instagram,
  Globe,
  Dribbble,
  Linkedin,
};


function ContactHero() {
  const titleRef = useSplitText<HTMLHeadingElement>({
    type: 'words',
    triggerOnScroll: true,
    y: 50,
    stagger: 0.04,
  });

  return (
    <section className="relative pt-32 lg:pt-40 pb-16 overflow-hidden">
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'url(/assets/contact-bg.jpg)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
      <div className="relative z-10 section-padding max-w-6xl mx-auto">
        <span className="font-mono text-xs text-gold tracking-[0.2em] uppercase block mb-4">
          Get in Touch
        </span>
        <h1
          ref={titleRef}
          className="font-display text-4xl sm:text-5xl lg:text-6xl text-white leading-[1.05] mb-6"
        >
          Let's Work Together
        </h1>
        <p className="font-body text-gray text-lg max-w-2xl leading-relaxed">
          Have a project in mind? I'd love to hear about it. Whether you need a complete brand identity, packaging design, or a digital experience, let's create something extraordinary together.
        </p>
      </div>
    </section>
  );
}

function ContactFormSection() {
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const formRef = useScrollReveal<HTMLDivElement>({ y: 30 });
  const infoRef = useScrollReveal<HTMLDivElement>({ y: 30, delay: 0.2 });

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) newErrors.email = 'Invalid email';
    if (!formData.message.trim()) newErrors.message = 'Message is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setIsSubmitting(true);

    try {
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        subject: formData.subject || 'New Contact Form Submission',
        message: formData.message,
        to_name: 'Galih Adam',
      };

      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        templateParams,
        EMAILJS_PUBLIC_KEY
      );

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 5000);
    } catch (error) {
      console.error('EmailJS Error:', error);
      alert('Failed to send message. Please try again later or contact me via email directly.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClasses =
    'w-full bg-[#1c1c1c] border-b-2 border-[#333] text-white px-4 py-3 font-body text-sm focus:border-gold focus:outline-none transition-colors duration-300 placeholder:text-[#555]';

  return (
    <section className="section-padding py-16 lg:py-24 bg-black-surface">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
        <div ref={formRef}>
          <SectionHeading
            number="01"
            title="Send a Message"
          />
          {submitted ? (
            <LiquidGlassCard className="p-8 text-center">
              <Send size={32} className="text-gold mx-auto mb-4" />
              <h3 className="font-display text-xl text-white mb-2">Message Sent!</h3>
              <p className="font-body text-sm text-gray">Thank you for reaching out. I'll get back to you shortly.</p>
            </LiquidGlassCard>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6" noValidate>
              <div>
                <label htmlFor="name" className="block font-mono text-xs text-gray tracking-wider uppercase mb-2">
                  Your Name *
                </label>
                <input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className={inputClasses}
                  placeholder="John Doe"
                  aria-required="true"
                  aria-invalid={!!errors.name}
                />
                {errors.name && <p className="mt-1 text-xs text-red-400">{errors.name}</p>}
              </div>
              <div>
                <label htmlFor="email" className="block font-mono text-xs text-gray tracking-wider uppercase mb-2">
                  Email Address *
                </label>
                <input
                  id="email"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className={inputClasses}
                  placeholder="john@example.com"
                  aria-required="true"
                  aria-invalid={!!errors.email}
                />
                {errors.email && <p className="mt-1 text-xs text-red-400">{errors.email}</p>}
              </div>
              <div>
                <label htmlFor="subject" className="block font-mono text-xs text-gray tracking-wider uppercase mb-2">
                  Subject
                </label>
                <input
                  id="subject"
                  type="text"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className={inputClasses}
                  placeholder="Project Inquiry"
                />
              </div>
              <div>
                <label htmlFor="message" className="block font-mono text-xs text-gray tracking-wider uppercase mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className={`${inputClasses} min-h-[140px] resize-none`}
                  placeholder="Tell me about your project..."
                  aria-required="true"
                  aria-invalid={!!errors.message}
                />
                {errors.message && <p className="mt-1 text-xs text-red-400">{errors.message}</p>}
              </div>
              <button 
                type="submit" 
                disabled={isSubmitting}
                className={`gold-button-primary w-full ${isSubmitting ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {isSubmitting ? (
                  <span className="flex items-center justify-center">
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    Processing...
                  </span>
                ) : (
                  <>
                    <Send size={16} className="mr-2" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        <div ref={infoRef}>
          <SectionHeading
            number="02"
            title="Contact Info"
          />
          <div className="space-y-6 mb-10">
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center border border-[#D4AF3730] text-gold group-hover:bg-gold group-hover:text-black transition-all duration-300 flex-shrink-0">
                <Mail size={18} />
              </div>
              <div>
                <span className="font-mono text-xs text-gray tracking-wider uppercase block mb-1">Email</span>
                <span className="font-body text-white">{contactData.email}</span>
              </div>
            </div>
            <a
              href={`https://wa.me/${contactData.phoneRaw}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-4 group"
            >
              <div className="w-11 h-11 rounded-full flex items-center justify-center border border-[#D4AF3730] text-gold group-hover:bg-gold group-hover:text-black transition-all duration-300 flex-shrink-0">
                <Phone size={18} />
              </div>
              <div>
                <span className="font-mono text-xs text-gray tracking-wider uppercase block mb-1">Phone</span>
                <span className="font-body text-white group-hover:text-gold transition-colors">{contactData.phone}</span>
              </div>
            </a>
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-full flex items-center justify-center border border-[#D4AF3730] text-gold flex-shrink-0">
                <MapPin size={18} />
              </div>
              <div>
                <span className="font-mono text-xs text-gray tracking-wider uppercase block mb-1">Location</span>
                <span className="font-body text-white">{contactData.location}</span>
                <p className="font-body text-sm text-gray mt-1">{contactData.address}</p>
              </div>
            </div>
          </div>

          <div className="mb-10">
            <span className="font-mono text-xs text-gray tracking-wider uppercase block mb-4">
              Follow Me
            </span>
            <div className="flex items-center gap-3">
              {socialLinkData.map(({ name, url, icon }) => {
                const Icon = socialIconMap[icon];
                if (!Icon) return null;
                return (
                  <a
                    key={name}
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${name} profile`}
                    className="w-11 h-11 rounded-full flex items-center justify-center border border-[#D4AF3730] text-gray hover:text-gold hover:border-gold transition-all duration-300"
                  >
                    <Icon size={18} />
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function MapSection() {
  return (
    <section className="relative h-80 lg:h-96 overflow-hidden">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3953.1!2d110.377!3d-7.774!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e7a59b2!2sYogyakarta!5e0!3m2!1sen!2sid!4v1"
        width="100%"
        height="100%"
        style={{ border: 0, filter: 'invert(0.9) hue-rotate(180deg) saturate(0.3)' }}
        allowFullScreen
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        title="Map showing Galih Adam's location in Yogyakarta"
        aria-label="Google Maps showing Yogyakarta location"
      />
      <div className="absolute bottom-4 right-4 liquid-glass px-4 py-2">
        <span className="font-body text-xs text-white">Yogyakarta, Indonesia</span>
      </div>
    </section>
  );
}

function PrivacyPolicySection() {
  const [searchParams] = useSearchParams();
  const initialOpen = searchParams.get('privacy') === 'true';
  const [open, setOpen] = useState(initialOpen);

  useEffect(() => {
    if (!initialOpen) return;
    // keep behavior: scroll on entry when privacy=true
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialOpen]);


  return (
    <section className="section-padding py-12 bg-black border-t border-[#222]">
      <div className="max-w-3xl mx-auto">
        <button
          onClick={() => setOpen(!open)}
          className="flex items-center justify-between w-full text-left group"
          aria-expanded={open}
        >
          <span className="font-mono text-xs text-gray tracking-wider uppercase group-hover:text-gold transition-colors">
            Privacy Policy
          </span>
          {open ? <ChevronUp size={16} className="text-gray" /> : <ChevronDown size={16} className="text-gray" />}
        </button>
        {open && (
          <div className="mt-6 space-y-4 font-body text-sm text-gray leading-relaxed">
            <p>
              This privacy policy explains how your personal information is collected, used, and protected when you use this contact form.
            </p>
            <p>
              <strong className="text-white">Information Collection:</strong> When you submit the contact form, we collect your name, email address, and message content. This information is used solely to respond to your inquiry.
            </p>
            <p>
              <strong className="text-white">Data Usage:</strong> Your information is sent directly via email and is not stored in any database or shared with third parties.
            </p>
            <p>
              <strong className="text-white">Contact:</strong> For any privacy-related questions, please contact adamgalih489@gmail.com.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}

export default function ContactPage() {
  return (
    <>
      <SEOHelmet
        title="Contact — Galih Adam | Visual Communication Designer"
        description="Get in touch with Galih Adam for your next design project. Based in Yogyakarta, Indonesia. Email: adamgalih489@gmail.com"
        path="/contact"
      />
      <ContactHero />
      <ContactFormSection />
      <MapSection />
      <PrivacyPolicySection />
    </>
  );
}
