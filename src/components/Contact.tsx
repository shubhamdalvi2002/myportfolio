import { motion } from "motion/react";
import { AlertCircle, ArrowUpRight } from "lucide-react";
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

const MIN_LOCAL_PHONE_DIGITS = 6;
const MAX_INTERNATIONAL_PHONE_DIGITS = 15;
const PHONE_CHARS_PATTERN = /^[\d\s\-()]+$/;
const DOMAIN_LABEL_PATTERN = /^[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?$/;
const TLD_PATTERN = /^(?:[a-zA-Z]{2,}|xn--[a-zA-Z0-9-]{2,})$/;

function isValidEmailAddress(value: string, inputEl?: HTMLInputElement | null): boolean {
  if (!value || value.length > FIELD_LIMITS.email || /\s/.test(value)) {
    return false;
  }

  const parts = value.split("@");
  if (parts.length !== 2) {
    return false;
  }

  const [localPart, domain] = parts;
  if (!localPart || !domain || localPart.length > 64) {
    return false;
  }

  if (localPart.startsWith(".") || localPart.endsWith(".") || localPart.includes("..")) {
    return false;
  }

  if (domain.startsWith(".") || domain.endsWith(".") || domain.includes("..")) {
    return false;
  }

  const labels = domain.split(".");
  if (labels.length < 2) {
    return false;
  }

  const tld = labels[labels.length - 1];
  if (!TLD_PATTERN.test(tld)) {
    return false;
  }

  if (!labels.every((label) => label.length > 0 && label.length <= 63 && DOMAIN_LABEL_PATTERN.test(label))) {
    return false;
  }

  // Integrate native browser validity check for type="email" when element value matches
  if (inputEl && inputEl.value.trim() === value && !inputEl.checkValidity()) {
    return false;
  }

  return true;
}

function hasValidPhoneFormatting(localPart: string): boolean {
  if (localPart.startsWith("-") || localPart.endsWith("-")) {
    return false;
  }

  if (/-\s*-/.test(localPart) || /\(\s*-|-\s*\)/.test(localPart)) {
    return false;
  }

  let parenDepth = 0;
  let digitsInParen = 0;

  for (const ch of localPart) {
    if (ch === "(") {
      if (parenDepth > 0) {
        return false;
      }
      parenDepth = 1;
      digitsInParen = 0;
    } else if (ch === ")") {
      if (parenDepth === 0 || digitsInParen === 0) {
        return false;
      }
      parenDepth = 0;
      digitsInParen = 0;
    } else if (/\d/.test(ch) && parenDepth === 1) {
      digitsInParen += 1;
    }
  }

  return parenDepth === 0;
}

function normalizeLocalPhone(rawPhone: string, countryCode: string): {
  localDigits: string;
  error?: string;
} {
  const trimmed = rawPhone.trim();
  const code = countryCode.trim();
  const codeDigits = code.replace(/\D/g, "");

  if (!trimmed) {
    return { localDigits: "", error: "Please enter your mobile number." };
  }

  if (trimmed.length > FIELD_LIMITS.phone) {
    return {
      localDigits: "",
      error: `Phone number must be ${FIELD_LIMITS.phone} characters or fewer.`,
    };
  }

  if (trimmed.startsWith("(+")) {
    return {
      localDigits: "",
      error: "Country code is already selected. Enter your local number without a + prefix.",
    };
  }

  if (/^00[\s\-(\d]/.test(trimmed)) {
    const after00 = trimmed.replace(/^00[\s-]*/, "");
    const matchesSelected = codeDigits && after00.startsWith(codeDigits);
    return {
      localDigits: "",
      error: matchesSelected
        ? `Country code is already selected. Enter your local number without a leading 00${codeDigits} prefix.`
        : "Country code is already selected. Enter your local number without an international 00 prefix.",
    };
  }

  let localPart = trimmed;
  let strippedLeadingCode = false;

  if (localPart.startsWith("+")) {
    if (localPart.startsWith(code)) {
      localPart = localPart.slice(code.length);
      if (localPart.startsWith("+")) {
        return {
          localDigits: "",
          error: `Duplicate country code detected. Enter your local number once without repeating ${code}.`,
        };
      }
      // Strip whitespace or a single separator hyphen directly after the matched country code
      localPart = localPart.replace(/^\s+/, "");
      if (localPart.startsWith("-")) {
        localPart = localPart.slice(1).replace(/^\s+/, "");
      }
      strippedLeadingCode = true;
    } else {
      return {
        localDigits: "",
        error: "Country code is already selected. Enter your local number without a leading + prefix.",
      };
    }
  }

  if (!localPart) {
    return {
      localDigits: "",
      error: "Please enter your local mobile number after the country code.",
    };
  }

  if (localPart.includes("+")) {
    return {
      localDigits: "",
      error: `Enter your local number without extra + symbols or repeated ${code} prefixes.`,
    };
  }

  if (!PHONE_CHARS_PATTERN.test(localPart)) {
    return {
      localDigits: "",
      error: "Please enter digits only (spaces, hyphens, and parentheses are allowed).",
    };
  }

  if (!hasValidPhoneFormatting(localPart)) {
    return {
      localDigits: "",
      error: "Please check your phone number formatting (use balanced parentheses and single hyphens between digits).",
    };
  }

  const localDigits = localPart.replace(/\D/g, "");

  // Reject bogus +10 style prefix collisions when +1 was pasted without separator
  if (strippedLeadingCode && codeDigits === "1" && localPart.startsWith("0")) {
    return {
      localDigits: "",
      error: "Please enter a valid local number after +1.",
    };
  }

  // Reject duplicate country code prefixes
  if (codeDigits) {
    const separatedPrefixPattern = new RegExp(`^(?:\\(\\s*)?${codeDigits}(?:\\s*\\))?[\\s\\-()]`);
    const prefixMatch = localPart.match(separatedPrefixPattern);
    if (prefixMatch) {
      const remainingAfterPrefix = localPart.slice(prefixMatch[0].length).replace(/\D/g, "");
      if (
        (strippedLeadingCode && remainingAfterPrefix.length >= MIN_LOCAL_PHONE_DIGITS) ||
        remainingAfterPrefix.length >= 10 ||
        (codeDigits.length >= 2 &&
          codeDigits !== "91" &&
          remainingAfterPrefix.length >= 8 &&
          localDigits.length >= codeDigits.length + 8)
      ) {
        return {
          localDigits: "",
          error: `Duplicate country code detected. Enter your local number without repeating ${code}.`,
        };
      }
    }

    if (codeDigits === "91" && localDigits.startsWith("91") && localDigits.length > 10) {
      return {
        localDigits: "",
        error: "Duplicate country code detected. Enter your 10-digit Indian mobile number without repeating +91.",
      };
    }

    if (codeDigits === "1" && localDigits.startsWith("1") && localDigits.length === 11) {
      return {
        localDigits: "",
        error: "Duplicate country code detected. Enter your 10-digit number without repeating +1.",
      };
    }
  }

  const totalDigits = codeDigits.length + localDigits.length;

  if (localDigits.length < MIN_LOCAL_PHONE_DIGITS) {
    return {
      localDigits: "",
      error: `Please enter at least ${MIN_LOCAL_PHONE_DIGITS} digits for the local phone number.`,
    };
  }

  if (totalDigits > MAX_INTERNATIONAL_PHONE_DIGITS) {
    return {
      localDigits: "",
      error: `Full international number including ${code} cannot exceed ${MAX_INTERNATIONAL_PHONE_DIGITS} digits.`,
    };
  }

  return { localDigits };
}

function buildMailtoUrl(params: {
  name: string;
  email: string;
  countryCode: string;
  localDigits: string;
  message: string;
}): string {
  const normalizedPhone = `${params.countryCode} ${params.localDigits}`;
  const subject = encodeURIComponent(`Portfolio Enquiry from ${params.name}`);
  const body = encodeURIComponent(
    `Name: ${params.name}\nEmail: ${params.email}\nMobile: ${normalizedPhone}\n\nMessage:\n${params.message}`
  );
  return `mailto:shubhamdalvi7218@gmail.com?subject=${subject}&body=${body}`;
}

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

  const validate = (values: FormData): { nextErrors: FormErrors; normalizedLocalDigits: string } => {
    const nextErrors: FormErrors = {};
    const name = values.name.trim();
    const email = values.email.trim();
    const message = values.message.trim();

    if (!name) {
      nextErrors.name = "Please enter your name.";
    } else if (name.length > FIELD_LIMITS.name) {
      nextErrors.name = `Name must be ${FIELD_LIMITS.name} characters or fewer.`;
    }

    if (!email) {
      nextErrors.email = "Please enter your email address.";
    } else if (!isValidEmailAddress(email, emailRef.current)) {
      nextErrors.email = "Please enter a valid email address (for example, name@example.com).";
    }

    const phoneResult = normalizeLocalPhone(values.phone, values.countryCode);
    if (phoneResult.error) {
      nextErrors.phone = phoneResult.error;
    }

    if (!message) {
      nextErrors.message = "Please enter a message.";
    } else if (message.length > FIELD_LIMITS.message) {
      nextErrors.message = `Message must be ${FIELD_LIMITS.message} characters or fewer.`;
    }

    return { nextErrors, normalizedLocalDigits: phoneResult.localDigits };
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

    const { nextErrors, normalizedLocalDigits } = validate(trimmedValues);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    setFormData({
      ...trimmedValues,
      phone: normalizedLocalDigits,
    });

    let link: HTMLAnchorElement | null = null;
    try {
      const mailtoUrl = buildMailtoUrl({
        name: trimmedValues.name,
        email: trimmedValues.email,
        countryCode: trimmedValues.countryCode,
        localDigits: normalizedLocalDigits,
        message: trimmedValues.message,
      });

      // Create a temporary link and click it - more reliable on mobile
      link = document.createElement("a");
      link.href = mailtoUrl;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      setDraftStatus("opened");
    } catch {
      setDraftStatus("error");
    } finally {
      if (link && link.parentNode) {
        link.parentNode.removeChild(link);
      }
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
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 xl:gap-24 items-center">
          <div className="min-w-0">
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
            className="glass-card p-5 sm:p-8 xl:p-12 relative z-10 pointer-events-auto min-w-0"
          >
            <form className="relative z-10 space-y-8" onSubmit={handleSubmit} noValidate>
              <div className="space-y-2 min-w-0">
                <label htmlFor="contact-name" className="block font-sans text-[10px] uppercase tracking-widest text-white/65">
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
                  className={`w-full bg-transparent border-b py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg text-white placeholder:text-white/50 ${
                    errors.name ? "border-rose-400/70" : "border-white/10"
                  }`}
                  placeholder="John Doe"
                />
                {errors.name && (
                  <p id="contact-name-error" role="alert" className="flex items-start gap-1.5 font-sans text-xs text-rose-300 leading-relaxed break-words">
                    <AlertCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errors.name}</span>
                  </p>
                )}
              </div>
              <div className="grid grid-cols-1 gap-8">
                <div className="space-y-2 min-w-0">
                  <label htmlFor="contact-email" className="block font-sans text-[10px] uppercase tracking-widest text-white/65">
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
                    className={`w-full bg-transparent border-b py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg text-white placeholder:text-white/50 ${
                      errors.email ? "border-rose-400/70" : "border-white/10"
                    }`}
                    placeholder="john@example.com"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="flex items-start gap-1.5 font-sans text-xs text-rose-300 leading-relaxed break-words">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
                <div className="space-y-2 min-w-0">
                  <label htmlFor="contact-phone" className="block font-sans text-[10px] uppercase tracking-widest text-white/65">
                    Mobile Number
                  </label>
                  <div className="flex flex-col sm:flex-row gap-4 sm:gap-2">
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
                      className="w-full sm:w-auto sm:shrink-0 bg-transparent border-b border-white/10 py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg text-white cursor-pointer"
                    >
                      <option value="+91" className="bg-black text-white">🇮🇳 +91</option>
                      <option value="+61" className="bg-black text-white">🇦🇺 +61</option>
                      <option value="+973" className="bg-black text-white">🇧🇭 +973</option>
                      <option value="+880" className="bg-black text-white">🇧🇩 +880</option>
                      <option value="+1" className="bg-black text-white">🇨🇦 +1</option>
                      <option value="+86" className="bg-black text-white">🇨🇳 +86</option>
                      <option value="+20" className="bg-black text-white">🇪🇬 +20</option>
                      <option value="+233" className="bg-black text-white">🇬🇭 +233</option>
                      <option value="+62" className="bg-black text-white">🇮🇩 +62</option>
                      <option value="+972" className="bg-black text-white">🇮🇱 +972</option>
                      <option value="+81" className="bg-black text-white">🇯🇵 +81</option>
                      <option value="+254" className="bg-black text-white">🇰🇪 +254</option>
                      <option value="+965" className="bg-black text-white">🇰🇼 +965</option>
                      <option value="+60" className="bg-black text-white">🇲🇾 +60</option>
                      <option value="+212" className="bg-black text-white">🇲🇦 +212</option>
                      <option value="+64" className="bg-black text-white">🇳🇿 +64</option>
                      <option value="+234" className="bg-black text-white">🇳🇬 +234</option>
                      <option value="+968" className="bg-black text-white">🇴🇲 +968</option>
                      <option value="+92" className="bg-black text-white">🇵🇰 +92</option>
                      <option value="+63" className="bg-black text-white">🇵🇭 +63</option>
                      <option value="+974" className="bg-black text-white">🇶🇦 +974</option>
                      <option value="+966" className="bg-black text-white">🇸🇦 +966</option>
                      <option value="+65" className="bg-black text-white">🇸🇬 +65</option>
                      <option value="+27" className="bg-black text-white">🇿🇦 +27</option>
                      <option value="+82" className="bg-black text-white">🇰🇷 +82</option>
                      <option value="+66" className="bg-black text-white">🇹🇭 +66</option>
                      <option value="+971" className="bg-black text-white">🇦🇪 +971</option>
                      <option value="+44" className="bg-black text-white">🇬🇧 +44</option>
                      <option value="+1" className="bg-black text-white">🇺🇸 +1</option>
                      <option value="+84" className="bg-black text-white">🇻🇳 +84</option>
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
                      className={`w-full sm:flex-1 sm:min-w-0 bg-transparent border-b py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg text-white placeholder:text-white/50 ${
                        errors.phone ? "border-rose-400/70" : "border-white/10"
                      }`}
                      placeholder="98765 43210"
                    />
                  </div>
                  {errors.phone && (
                    <p id="contact-phone-error" role="alert" className="flex items-start gap-1.5 font-sans text-xs text-rose-300 leading-relaxed break-words">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>
              </div>
              <div className="space-y-2 min-w-0">
                <label htmlFor="contact-message" className="block font-sans text-[10px] uppercase tracking-widest text-white/65">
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
                  className={`w-full bg-transparent border-b py-4 outline-none focus:border-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface rounded-sm transition-colors font-sans text-lg text-white placeholder:text-white/50 resize-none ${
                    errors.message ? "border-rose-400/70" : "border-white/10"
                  }`}
                  placeholder="How can I help you?"
                />
                {errors.message ? (
                  <p id="contact-message-error" role="alert" className="flex items-start gap-1.5 font-sans text-xs text-rose-300 leading-relaxed break-words">
                    <AlertCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                ) : (
                  <p id="contact-message-hint" className="font-sans text-[11px] text-white/60 text-right">
                    {formData.message.length}/{FIELD_LIMITS.message}
                  </p>
                )}
              </div>
              <div className="space-y-4">
                <button
                  type="submit"
                  className="relative z-20 w-full py-6 bg-white text-black font-sans text-[11px] uppercase tracking-[0.2em] font-bold hover:bg-indigo-600 hover:text-white active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-surface transition-all duration-500 cursor-pointer"
                >
                  Open Email Draft
                </button>
                <p className="font-sans text-xs text-white/65 leading-relaxed text-center">
                  This button opens a pre-filled draft in your email app. You will need to review and send the email manually. No message data is stored or sent automatically.
                </p>
                {draftStatus === "opened" && (
                  <p
                    role="status"
                    aria-live="polite"
                    className="font-sans text-xs text-white/80 leading-relaxed border border-white/15 bg-white/5 px-4 py-3 text-center break-words"
                  >
                    Your email application has been requested to open. Please review and send your message. If no email app opened, use the direct email or WhatsApp links beside this form.
                  </p>
                )}
                {draftStatus === "error" && (
                  <p
                    role="alert"
                    className="flex items-start justify-center gap-1.5 font-sans text-xs text-rose-300 leading-relaxed border border-rose-400/30 bg-rose-400/5 px-4 py-3 text-center break-words"
                  >
                    <AlertCircle size={14} className="shrink-0 mt-0.5" aria-hidden="true" />
                    <span>Unable to open an email draft automatically. Your details are still above — please contact me directly via the email or WhatsApp links beside this form.</span>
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

