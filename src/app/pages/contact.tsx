import { GoldParticles } from "../components/gold-particles";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Upload,
  ChevronDown,
  Send,
  Check,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { toast } from "sonner";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
    contactMethod: "email",
  });
  const [submitted, setSubmitted] = useState(false);
  const [uploadedFile, setUploadedFile] = useState<
    string | null
  >(null);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [focusedField, setFocusedField] = useState<
    string | null
  >(null);
  const [charCount, setCharCount] = useState(0);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const subjectOptions = [
    { value: "booking", label: "Booking Inquiry" },
    { value: "product", label: "Product Question" },
    { value: "consultation", label: "Consultation Request" },
    { value: "partnership", label: "Partnership" },
    { value: "general", label: "General Inquiry" },
  ];

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener(
        "mousedown",
        handleClickOutside,
      );
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Message sent successfully!", {
      description: "We'll get back to you within 24 hours.",
    });
    setSubmitted(true);
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "message") {
      setCharCount(value.length);
    }
  };

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (e.target.files && e.target.files[0]) {
      setUploadedFile(e.target.files[0].name);
      toast.success("File uploaded successfully!");
    }
  };

  const handleReturnHome = () => {
    window.location.href = "/";
  };

  const faqs = [
    {
      question: "How soon can I book?",
      answer:
        "Most appointments are available within 48 hours. For urgent consultations, we offer same-day bookings based on availability.",
    },
    {
      question: "Do you require deposits?",
      answer:
        "A 50% deposit is required for all treatments. This secures your appointment and can be applied to product purchases.",
    },
    {
      question: "Can I reschedule?",
      answer:
        "Yes! We offer free rescheduling with 24-hour notice. Same-day changes may incur a fee.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <GoldParticles />
      <section className="relative h-[40vh] min-h-[300px] flex items-center justify-center overflow-hidden bg-gradient-to-br from-blush/20 to-accent/10">
        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <h1
            className="font-serif text-5xl sm:text-6xl text-foreground mb-4"
            style={{ fontWeight: 400 }}
          >
            Get in Touch
          </h1>
          <p className="text-lg text-foreground/70 max-w-2xl mx-auto">
            We're here to answer your questions and help you
            begin your journey
          </p>
        </div>
      </section>

      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16">
            <div className="relative">
              <div className="backdrop-blur-xl bg-warm-white/40 border border-accent/20 p-8 lg:p-12 shadow-[0_0_30px_rgba(198,167,139,0.15)]">
                {!submitted ? (
                  <>
                    <h2
                      className="font-serif text-4xl text-foreground mb-3"
                      style={{ fontWeight: 400 }}
                    >
                      Send a Message
                    </h2>
                    <p className="text-foreground/60 mb-10">
                      We'll respond within 24 hours
                    </p>

                    <form
                      onSubmit={handleSubmit}
                      className="space-y-6"
                    >
                      <div className="relative">
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          onFocus={() =>
                            setFocusedField("name")
                          }
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-5 py-4 bg-warm-white/30 border border-border/20 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent/50 focus:bg-warm-white/50 focus:shadow-[0_0_20px_rgba(198,167,139,0.15)] transition-all duration-300"
                          placeholder="Full Name"
                        />
                        {formData.name && (
                          <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent animate-in fade-in duration-300" />
                        )}
                      </div>

                      <div className="relative">
                        <input
                          type="email"
                          id="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          onFocus={() =>
                            setFocusedField("email")
                          }
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-5 py-4 bg-warm-white/30 border border-border/20 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent/50 focus:bg-warm-white/50 focus:shadow-[0_0_20px_rgba(198,167,139,0.15)] transition-all duration-300"
                          placeholder="Email Address"
                        />
                        {formData.email &&
                          formData.email.includes("@") && (
                            <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent animate-in fade-in duration-300" />
                          )}
                      </div>

                      <div className="relative">
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          onFocus={() =>
                            setFocusedField("phone")
                          }
                          onBlur={() => setFocusedField(null)}
                          className="w-full px-5 py-4 bg-warm-white/30 border border-border/20 text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent/50 focus:bg-warm-white/50 focus:shadow-[0_0_20px_rgba(198,167,139,0.15)] transition-all duration-300"
                          placeholder="Phone Number (Optional)"
                        />
                        {formData.phone &&
                          formData.phone.length >= 10 && (
                            <Check className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-accent animate-in fade-in duration-300" />
                          )}
                      </div>

                      <div
                        className="relative"
                        ref={dropdownRef}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setIsDropdownOpen(!isDropdownOpen);
                            setFocusedField(
                              isDropdownOpen ? null : "subject",
                            );
                          }}
                          className={`w-full px-3 py-2 bg-warm-white/30 border border-border/20 text-left text-sm focus:outline-none focus:border-accent/50 focus:bg-warm-white/50 transition-all duration-300 ${!formData.subject ? "text-foreground/40" : "text-foreground"} ${isDropdownOpen ? "border-accent/50 bg-warm-white/50" : ""}`}
                        >
                          {formData.subject
                            ? subjectOptions.find(
                                (opt) =>
                                  opt.value ===
                                  formData.subject,
                              )?.label
                            : "Select Subject"}
                        </button>
                        <ChevronDown
                          className={`absolute right-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-accent/60 pointer-events-none transition-all duration-300 ${isDropdownOpen ? "rotate-180 text-accent" : ""}`}
                        />
                        {formData.subject && (
                          <Check className="absolute right-7 top-1/2 -translate-y-1/2 w-3 h-3 text-accent animate-in fade-in duration-300" />
                        )}

                        {isDropdownOpen && (
                          <div className="absolute top-full left-0 right-0 mt-0.5 bg-warm-white border border-accent/20 shadow-lg overflow-hidden z-50 animate-in fade-in slide-in-from-top-1 duration-150">
                            {subjectOptions.map(
                              (option, index) => (
                                <button
                                  key={option.value}
                                  type="button"
                                  onClick={() => {
                                    setFormData({
                                      ...formData,
                                      subject: option.value,
                                    });
                                    setIsDropdownOpen(false);
                                    setFocusedField(null);
                                  }}
                                  className={`w-full px-3 py-2 text-left text-sm transition-all duration-150 ${
                                    formData.subject ===
                                    option.value
                                      ? "bg-accent/10 text-accent"
                                      : "text-foreground/80 hover:bg-blush/30 hover:text-foreground"
                                  } ${index !== subjectOptions.length - 1 ? "border-b border-border/10" : ""}`}
                                >
                                  <div className="flex items-center justify-between">
                                    <span className="text-sm">
                                      {option.label}
                                    </span>
                                    {formData.subject ===
                                      option.value && (
                                      <Check className="w-3.5 h-3.5 text-accent" />
                                    )}
                                  </div>
                                </button>
                              ),
                            )}
                          </div>
                        )}
                      </div>

                      <div className="relative">
                        <textarea
                          id="message"
                          name="message"
                          required
                          value={formData.message}
                          onChange={handleChange}
                          onFocus={() =>
                            setFocusedField("message")
                          }
                          onBlur={() => setFocusedField(null)}
                          maxLength={500}
                          rows={5}
                          className="w-full px-5 py-4 bg-warm-white/30 border border-border/20 rounded text-foreground placeholder:text-foreground/40 focus:outline-none focus:border-accent/50 focus:bg-warm-white/50 focus:shadow-[0_0_20px_rgba(198,167,139,0.15)] transition-all duration-300 resize-none"
                          placeholder="Tell us about your needs..."
                        />
                        <div className="absolute bottom-3 right-3 text-xs text-foreground/40">
                          {charCount}/500
                        </div>
                      </div>

                      <div className="space-y-4 pt-2">
                        <div>
                          <label
                            htmlFor="fileUpload"
                            className="flex items-center gap-3 cursor-pointer group"
                          >
                            <div
                              className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${uploadedFile ? "bg-accent/20" : "bg-accent/10 group-hover:bg-accent/20"}`}
                            >
                              {uploadedFile ? (
                                <Check className="w-5 h-5 text-accent" />
                              ) : (
                                <Upload className="w-5 h-5 text-accent" />
                              )}
                            </div>
                            <div>
                              <p className="text-sm text-foreground/80">
                                Upload skin concern photo
                                (optional)
                              </p>
                              {uploadedFile && (
                                <p className="text-xs text-accent mt-0.5">
                                  {uploadedFile}
                                </p>
                              )}
                            </div>
                          </label>
                          <input
                            type="file"
                            id="fileUpload"
                            onChange={handleFileUpload}
                            accept="image/*"
                            className="hidden"
                          />
                        </div>

                        <div>
                          <p className="text-sm text-foreground/60 mb-3">
                            Preferred Contact Method
                          </p>
                          <div className="flex gap-4">
                            <label className="flex items-center gap-2 cursor-pointer group">
                              <div
                                className={`relative w-5 h-5 rounded-full border-2 transition-all duration-300 ${formData.contactMethod === "email" ? "border-accent bg-accent" : "border-border/30 group-hover:border-accent/50"}`}
                              >
                                {formData.contactMethod ===
                                  "email" && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-warm-white" />
                                  </div>
                                )}
                              </div>
                              <input
                                type="radio"
                                name="contactMethod"
                                value="email"
                                checked={
                                  formData.contactMethod ===
                                  "email"
                                }
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <span className="text-sm text-foreground/80">
                                Email
                              </span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer group">
                              <div
                                className={`relative w-5 h-5 rounded-full border-2 transition-all duration-300 ${formData.contactMethod === "phone" ? "border-accent bg-accent" : "border-border/30 group-hover:border-accent/50"}`}
                              >
                                {formData.contactMethod ===
                                  "phone" && (
                                  <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="w-2 h-2 rounded-full bg-warm-white" />
                                  </div>
                                )}
                              </div>
                              <input
                                type="radio"
                                name="contactMethod"
                                value="phone"
                                checked={
                                  formData.contactMethod ===
                                  "phone"
                                }
                                onChange={handleChange}
                                className="sr-only"
                              />
                              <span className="text-sm text-foreground/80">
                                Phone
                              </span>
                            </label>
                          </div>
                        </div>
                      </div>

                      <button
                        type="submit"
                        className="w-full group relative px-12 py-4 bg-foreground text-warm-white overflow-hidden transition-all duration-500 hover:shadow-lg rounded-full mt-8"
                      >
                        <span className="relative z-10 text-sm uppercase tracking-widest flex items-center justify-center gap-2">
                          <Send className="w-4 h-4" />
                          Send Message
                        </span>
                        <div className="absolute inset-0 bg-accent translate-x-[-100%] group-hover:translate-x-0 transition-transform duration-500 rounded-full" />
                      </button>
                    </form>
                  </>
                ) : (
                  <div className="text-center py-12">
                    <div className="mb-6">
                      <div className="w-20 h-20 mx-auto rounded-full bg-accent/10 flex items-center justify-center mb-6 animate-in zoom-in duration-500">
                        <Check className="w-10 h-10 text-accent" />
                      </div>
                      <h2
                        className="font-serif text-3xl text-foreground mb-3"
                        style={{ fontWeight: 400 }}
                      >
                        Thank you for reaching out 🤍
                      </h2>
                      <p className="text-foreground/70 text-lg mb-8">
                        Our team will contact you shortly.
                      </p>
                    </div>
                    <button
                      onClick={handleReturnHome}
                      className="group relative px-12 py-4 bg-foreground text-warm-white overflow-hidden transition-all duration-500 hover:shadow-lg rounded-full"
                    >
                      <span className="relative z-10 text-sm uppercase tracking-widest">
                        Return Home
                      </span>
                      <div className="absolute inset-0 bg-accent translate-y-full group-hover:translate-y-0 transition-transform duration-500 rounded-full" />
                      <span className="absolute inset-0 z-10 flex items-center justify-center text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                        Return Home
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {!submitted && (
                <div className="mt-8 backdrop-blur-xl bg-warm-white/40 border border-accent/20 rounded-2xl p-8 shadow-[0_0_30px_rgba(198,167,139,0.15)]">
                  <h3
                    className="font-serif text-xl text-foreground mb-6"
                    style={{ fontWeight: 400 }}
                  >
                    Quick Questions
                  </h3>
                  <div className="space-y-3">
                    {faqs.map((faq, index) => (
                      <div
                        key={index}
                        className="border-b border-border/20 last:border-0"
                      >
                        <button
                          onClick={() =>
                            setOpenFaq(
                              openFaq === index ? null : index,
                            )
                          }
                          className="w-full flex items-center justify-between text-left py-3 group"
                        >
                          <span className="text-sm text-foreground/80 group-hover:text-accent transition-colors">
                            {faq.question}
                          </span>
                          <ChevronDown
                            className={`w-4 h-4 text-accent transition-transform duration-300 ${
                              openFaq === index
                                ? "rotate-180"
                                : ""
                            }`}
                          />
                        </button>
                        {openFaq === index && (
                          <p className="text-sm text-foreground/60 pb-3 pl-1 leading-relaxed animate-in fade-in slide-in-from-top-2 duration-300">
                            {faq.answer}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div>
              <h2
                className="font-serif text-3xl text-foreground mb-8"
                style={{ fontWeight: 400 }}
              >
                Visit Us
              </h2>

              <div className="space-y-8 mb-12">
                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blush/30 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <MapPin className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3
                      className="font-serif text-xl text-foreground mb-2"
                      style={{ fontWeight: 400 }}
                    >
                      Location
                    </h3>
                    <p className="text-foreground/70 leading-relaxed">
                      123 Luxury Lane
                      <br />
                      Beverly Hills, CA 90210
                      <br />
                      United States
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blush/30 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Phone className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3
                      className="font-serif text-xl text-foreground mb-2"
                      style={{ fontWeight: 400 }}
                    >
                      Phone
                    </h3>
                    <a
                      href="tel:+13105550123"
                      className="text-foreground/70 hover:text-accent transition-colors"
                    >
                      (310) 555-0123
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4 group cursor-pointer">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blush/30 to-accent/20 flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300">
                    <Mail className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3
                      className="font-serif text-xl text-foreground mb-2"
                      style={{ fontWeight: 400 }}
                    >
                      Email
                    </h3>
                    <a
                      href="mailto:hello@pashminabeauty.com"
                      className="text-foreground/70 hover:text-accent transition-colors"
                    >
                      hello@pashminabeauty.com
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blush/30 to-accent/20 flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3
                      className="font-serif text-xl text-foreground mb-2"
                      style={{ fontWeight: 400 }}
                    >
                      Hours
                    </h3>
                    <div className="text-foreground/70 space-y-1">
                      <p>Monday - Friday: 9:00 AM - 7:00 PM</p>
                      <p>Saturday: 10:00 AM - 6:00 PM</p>
                      <p>Sunday: 11:00 AM - 5:00 PM</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="aspect-[4/3] rounded-2xl overflow-hidden bg-gradient-to-br from-secondary/30 to-blush/20 border border-border/30 relative group cursor-pointer">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3305.4421085935517!2d-118.40162!3d34.0737!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x80c2bc04d6d147ab%3A0x193d136f0627e9f7!2sBeverly%20Hills%2C%20CA%2090210!5e0!3m2!1sen!2sus!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                  title="Pashmina Beauty Location"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}