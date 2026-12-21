import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useRef, useState } from "react";

type FormData = {
  name: string;
  email: string;
  countryCode: string;
  phone: string;
  message: string;
};

type FormErrors = Partial<Record<keyof FormData, string>>;

const FIELD_LIMITS = {
  name: 100,
  email: 254,
  phone: 20,
  message: 1500,
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_CHARS_PATTERN = /^[\d\s\-()]+$/;

export default function Contact() {
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [draftStatus, setDraftStatus] = useState<"idle" | "opened" | "error">("idle");

  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validate = (values: FormData): FormErrors => {
    const nextErrors: FormErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const phone = values.phone.trim();
    const message = values.message.trim();
    const phoneDigits = phone.replace(/\D/g, "");

    if (!name) {
      nextErrors.name = "Please enter your name.";
    } else if (name.length < 2) {
      nextErrors.name = "Name must be at least 2 characters.";
    } else if (name.length > FIELD_LIMITS.name) {
      nextErrors.name = `Name must be ${FIELD_LIMITS.name} characters or fewer.`;
    }

    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (email.length > FIELD_LIMITS.email || !EMAIL_PATTERN.test(email)) {
      nextErrors.email = "Please enter a valid email address.";
    }

    if (!phone) {
      nextErrors.phone = "Please enter your mobile number.";
    } else if (
      phone.length > FIELD_LIMITS.phone ||
      !PHONE_CHARS_PATTERN.test(phone) ||
      phoneDigits.length < 6 ||
      phoneDigits.length > 15
    ) {
      nextErrors.phone = "Please enter a valid phone number (6 to 15 digits).";
    }

    if (!message) {
      nextErrors.message = "Please enter a message.";
    } else if (message.length < 10) {
      nextErrors.message = "Message must be at least 10 characters.";
    } else if (message.length > FIELD_LIMITS.message) {
      nextErrors.message = `Message must be ${FIELD_LIMITS.message} characters or fewer.`;
    }

    return nextErrors;
  };

  const focusFirstError = (nextErrors: FormErrors) => {
    if (nextErrors.name) {
      nameRef.current?.focus();
    } else if (nextErrors.email) {
      emailRef.current?.focus();
    } else if (nextErrors.phone) {
      phoneRef.current?.focus();
    } else if (nextErrors.message) {
      messageRef.current?.focus();
    }
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDraftStatus("idle");

    const trimmedValues: FormData = {
      name: formData.name.trim(),
      email: formData.email.trim(),
      countryCode: formData.countryCode.trim(),
      phone: formData.phone.trim(),
      message: formData.message.trim(),
    };

    const nextErrors = validate(trimmedValues);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    setFormData(trimmedValues);

    const subject = encodeURIComponent(`Portfolio Enquiry from ${trimmedValues.name}`);
    const body = encodeURIComponent(
      `Name: ${trimmedValues.name}\nEmail: ${trimmedValues.email}\nMobile: ${trimmedValues.countryCode} ${trimmedValues.phone}\n\nMessage:\n${trimmedValues.message}`
    );

    const mailtoUrl = `mailto:shubhamdalvi7218@gmail.com?subject=${subject}&body=${body}`;

    try {
      // Create a temporary link and click it - more reliable on mobile
      const link = document.createElement("a");
      link.href = mailtoUrl;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      setDraftStatus("opened");
    } catch {
      setDraftStatus("error");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;
    setFormData(prev => ({ ...prev, [fieldName]: value }));
    if (errors[fieldName]) {
      setErrors(prev => ({ ...prev, [fieldName]: undefined }));
    }
    if (draftStatus !== "idle") {
      setDraftStatus("idle");
    }
  };

  return (
    <section id="contact" className="py-32 px-8 md:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-12"
            >
              <div className="flex items-center gap-4 mb-8">
                <span className="w-12 h-[1px] bg-accent" />
                <span className="font-sans text-[11px] uppercase tracking-[0.4em] text-accent">Contact</span>
              </div>
              <h2 className="text-6xl md:text-8xl font-display leading-[1] tracking-tighter mb-12">
                Let's start <br /> something great.
              </h2>
              <p className="font-sans text-xl text-white/40 leading-relaxed max-w-md">
                I'm currently available for new projects and collaborations. If you have an idea, let's bring it to life.
              </p>
            </motion.div>

            <div className="space-y-12">
              <div className="space-y-4">
                <h3 className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/30 mb-4">Direct Contact</h3>
                <a href="mailto:shubhamdalvi7218@gmail.com" className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg transition-colors">
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-white/30">Personal Email</span>
                    <span className="font-display text-xl md:text-2xl">shubhamdalvi7218@gmail.com</span>
                  </div>
                  <ArrowUpRight size={20} className="text-white/20 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </a>
                <a href="mailto:finnauracapital@gmail.com" className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg transition-colors">
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-white/30">Business Email</span>
                    <span className="font-display text-xl md:text-2xl">finnauracapital@gmail.com</span>
                  </div>
                  <ArrowUpRight size={20} className="text-white/20 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                </a>
                <a href="https://wa.me/917218918236" target="_blank" rel="noopener noreferrer" className="group flex items-center justify-between py-6 border-b border-white/10 hover:border-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg transition-colors">
                  <div className="flex flex-col">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-white/30">WhatsApp</span>
                    <span className="font-display text-xl md:text-2xl">+91 72189 18236</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="font-sans text-[10px] uppercase tracking-widest text-accent opacity-0 group-hover:opacity-100 transition-opacity">Chat Now</span>
                    <ArrowUpRight size={20} className="text-white/20 group-hover:text-accent group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
                  </div>
                </a>
              </div>

              <div className="space-y-6">
                <h3 className="font-sans text-[10px] uppercase tracking-[0.4em] text-white/30">Socials & Platforms</h3>
                <div className="flex flex-wrap gap-x-12 gap-y-6">
                  <a href="https://www.linkedin.com/in/shubham-dalvi-8bb31624b/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg transition-colors">
                    LinkedIn <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <a href="https://github.com/shubhamdalvi2002" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg transition-colors">
                    GitHub <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <a href="https://finncap-in.vercel.app/" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-white/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg transition-colors">
                    FinAura Capital <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                  <a href="https://drive.google.com/file/d/17hDO7wmTr5IQKWvnEmdTe7nP7DNp9fmk/view?usp=drive_link" target="_blank" rel="noopener noreferrer" className="group flex items-center gap-2 font-sans text-[11px] uppercase tracking-widest text-accent hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-4 focus-visible:ring-offset-bg transition-colors">
                    Resume <ArrowUpRight size={14} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="glass-card p-12 relative z-10 pointer-events-auto"
          >
            <form className="relative z-10 space-y-8" onSubmit={handleSubmit} noValidate>
              <div className="space-y-2">
                <label htmlFor="contact-name" className="block font-sans text-[10px] uppercase tracking-widest text-white/30">
                  Your Name
                </label>
                <input
                  ref={nameRef}
                  id="contact-name"
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  autoComplete="name"
                  maxLength={FIELD_LIMITS.name}
                  required
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "contact-name-error" : undefined}
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg"
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="font-sans text-xs text-rose-400">
                    {errors.name}
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label htmlFor="contact-email" className="block font-sans text-[10px] uppercase tracking-widest text-white/30">
                    Email Address
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    autoComplete="email"
                    maxLength={FIELD_LIMITS.email}
                    required
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg"
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="font-sans text-xs text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
                <div className="space-y-2">
                  <label htmlFor="contact-phone" className="block font-sans text-[10px] uppercase tracking-widest text-white/30">
                    Mobile Number
                  </label>
                  <div className="flex gap-2">
                    <label htmlFor="contact-country-code" className="sr-only">
                      Country code
                    </label>
                    <select
                      id="contact-country-code"
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      autoComplete="tel-country-code"
                      aria-label="Country code"
                      className="bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg cursor-pointer"
                    >
                      <option value="+91" className="bg-black">🇮🇳 +91</option>
                      <option value="+61" className="bg-black">🇦🇺 +61</option>
                      <option value="+973" className="bg-black">🇧🇭 +973</option>
                      <option value="+880" className="bg-black">🇧🇩 +880</option>
                      <option value="+1" className="bg-black">🇨🇦 +1</option>
                      <option value="+86" className="bg-black">🇨🇳 +86</option>
                      <option value="+20" className="bg-black">🇪🇬 +20</option>
                      <option value="+233" className="bg-black">🇬🇭 +233</option>
                      <option value="+62" className="bg-black">🇮🇩 +62</option>
                      <option value="+972" className="bg-black">🇮🇱 +972</option>
                      <option value="+81" className="bg-black">🇯🇵 +81</option>
                      <option value="+254" className="bg-black">🇰🇪 +254</option>
                      <option value="+965" className="bg-black">🇰🇼 +965</option>
                      <option value="+60" className="bg-black">🇲🇾 +60</option>
                      <option value="+212" className="bg-black">🇲🇦 +212</option>
                      <option value="+64" className="bg-black">🇳🇿 +64</option>
                      <option value="+234" className="bg-black">🇳🇬 +234</option>
                      <option value="+968" className="bg-black">🇴🇲 +968</option>
                      <option value="+92" className="bg-black">🇵🇰 +92</option>
                      <option value="+63" className="bg-black">🇵🇭 +63</option>
                      <option value="+974" className="bg-black">🇶🇦 +974</option>
                      <option value="+966" className="bg-black">🇸🇦 +966</option>
                      <option value="+65" className="bg-black">🇸🇬 +65</option>
                      <option value="+27" className="bg-black">🇿🇦 +27</option>
                      <option value="+82" className="bg-black">🇰🇷 +82</option>
                      <option value="+66" className="bg-black">🇹🇭 +66</option>
                      <option value="+971" className="bg-black">🇦🇪 +971</option>
                      <option value="+44" className="bg-black">🇬🇧 +44</option>
                      <option value="+1" className="bg-black">🇺🇸 +1</option>
                      <option value="+84" className="bg-black">🇻🇳 +84</option>
                    </select>
                    <input
                      ref={phoneRef}
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      autoComplete="tel-national"
                      maxLength={FIELD_LIMITS.phone}
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      className="flex-1 min-w-0 bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg"
                      placeholder="98765 43210"
                    />
                  </div>
                  {errors.phone && (
                    <p id="contact-phone-error" role="alert" className="font-sans text-xs text-rose-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2">
                <label htmlFor="contact-message" className="block font-sans text-[10px] uppercase tracking-widest text-white/30">
                  Message
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  maxLength={FIELD_LIMITS.message}
                  required
                  rows={4}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "contact-message-error" : "contact-message-hint"}
                  className="w-full bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg resize-none"
                  placeholder="How can I help you?"
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="font-sans text-xs text-rose-400">
                    {errors.message}
                  </p>
                ) : (
                  <p id="contact-message-hint" className="font-sans text-[11px] text-white/40 text-right">
                    {formData.message.length}/{FIELD_LIMITS.message}
                  </p>
                )}
              </div>
              <div className="space-y-4">
                <button
                  type="submit"
                  className="relative z-20 w-full py-6 bg-white text-black font-sans text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-accent hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-all duration-500 cursor-pointer"
                >
                  Open Email Draft
                </button>
                <p className="font-sans text-xs text-white/50 leading-relaxed text-center">
                  This button opens a pre-filled draft in your email app. You will need to send the email manually. No message data is stored or sent automatically.
                </p>
                {draftStatus === "opened" && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="font-sans text-xs text-white/70 leading-relaxed border border-white/10 bg-white/5 px-4 py-3 text-center"
                  >
                    Your email app was asked to open a draft to shubhamdalvi7218@gmail.com. Please review and send it manually. If no email app opened, use the direct email or WhatsApp links beside this form.
                  </p>
                )}
                {draftStatus === "error" && (
                  <p
                    role="alert"
                    className="font-sans text-xs text-rose-400 leading-relaxed border border-rose-400/20 bg-rose-400/5 px-4 py-3 text-center"
                  >
                    Unable to open an email draft automatically. Please contact me directly via the email or WhatsApp links beside this form.
                  </p>
                )}
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

