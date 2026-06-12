import React, { useState } from "react";
import { Mail, Instagram, ArrowRight, User, Building, Laptop, HelpCircle, Loader2, CheckCircle2, ClipboardCheck, Clipboard } from "lucide-react";
import { SERVICES_DATA } from "../data/agencyData";
import { motion, AnimatePresence } from "motion/react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    businessName: "",
    serviceInterested: "Social Media Management",
    projectDetails: ""
  });

  const [formErrors, setFormErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isCopied, setIsCopied] = useState(false);

  // Copy Email Clipboard helper
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@sanavxstudio.com");
    setIsCopied(true);
    setTimeout(() => setIsCopied(false), 2000);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validateForm = () => {
    const errors: Record<string, string> = {};
    if (!formData.name.trim()) errors.name = "Inquirer name is required";
    if (!formData.email.trim()) {
      errors.email = "Contact email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      errors.email = "Please specify a valid email address";
    }
    if (!formData.projectDetails.trim()) {
      errors.projectDetails = "Please describe some details of your objectives";
    }
    return errors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors = validateForm();
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }

    setIsSubmitting(true);

    // Simulate standard webhook / secure server submission lag
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
    }, 1500);
  };

  return (
    <section
      id="contact"
      className="py-24 md:py-32 bg-[#050505] relative border-t border-border-brand"
    >
      {/* Background visual graphics */}
      <div className="absolute top-1/4 right-0 w-[350px] h-[350px] rounded-full bg-[#0479F6]/5 blur-[130px] pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Context details */}
          <div className="lg:col-span-5 flex flex-col justify-between h-full">
            <div>
              <span className="font-mono text-xs tracking-[0.3em] text-accent uppercase mb-4 block font-medium">
                // PROJECT INITIATION
              </span>
              <h2 className="font-display font-black text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.05] mb-6">
                Let's Build <br />Something <br />Exceptional.
              </h2>
              <p className="font-sans text-sm text-text-secondary leading-relaxed tracking-wide mb-8 max-w-md">
                Whether you're building a brand, growing your social presence, or launching a website, SANAVX STUDIO is ready to help you create a stronger digital identity.
              </p>
            </div>

            {/* Direct Channels */}
            <div className="flex flex-col gap-4 mt-8">
              
              {/* Direct email card containing copy tool */}
              <div id="email-contact-block" className="p-5 rounded bg-black border border-white/5 flex items-center justify-between group hover:border-accent transition-all duration-300">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-[#0A0A0C] border border-white/5 flex items-center justify-center text-accent">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase text-[#A1A1AA] tracking-wider">Direct Agency Email</span>
                    <a
                      href="mailto:hello@sanavxstudio.com"
                      className="font-display font-semibold text-sm sm:text-base text-white hover:text-accent transition-colors"
                    >
                      hello@sanavxstudio.com
                    </a>
                  </div>
                </div>

                <button
                  id="copy-email-btn"
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded bg-white/[0.03] border border-white/5 text-[#A1A1AA] hover:text-white hover:border-accent hover:bg-accent/10 transition-colors"
                  title="Copy email to clipboard"
                >
                  {isCopied ? <ClipboardCheck className="w-4.5 h-4.5 text-accent" /> : <Clipboard className="w-4.5 h-4.5" />}
                </button>
              </div>

              {/* Instagram link */}
              <a
                id="instagram-contact-link"
                href="https://instagram.com/sanavxstudio"
                target="_blank"
                rel="no-referrer noreferrer"
                className="p-5 rounded bg-black border border-white/5 flex items-center justify-between group hover:border-accent transition-colors duration-300"
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded bg-[#0A0A0C] border border-white/5 flex items-center justify-center text-accent">
                    <Instagram className="w-5 h-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-mono text-[9px] uppercase text-[#A1A1AA] tracking-wider">Instagram channel</span>
                    <span className="font-display font-semibold text-sm sm:text-base text-white group-hover:text-accent transition-colors">
                      @sanavxstudio
                    </span>
                  </div>
                </div>

                <div className="w-8 h-8 rounded-full border border-white/5 flex items-center justify-center text-[#A1A1AA] group-hover:bg-accent group-hover:border-accent group-hover:text-white transition-all duration-300">
                  <ArrowRight className="w-4 h-4" />
                </div>
              </a>

            </div>
          </div>

          {/* Right Column: Intake Questionnaire Contact Form */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              {!isSuccess ? (
                <motion.div
                  id="contact-form-wrapper"
                  className="bg-black border border-white/10 rounded-lg p-8 sm:p-10 relative overflow-hidden"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                >
                  <form onSubmit={handleSubmit} className="flex flex-col gap-6" id="intake-form">
                    <h3 className="font-display font-black text-xl text-white tracking-tight pb-3 border-b border-white/5 flex items-center justify-between">
                      <span>Project Parameters Intake</span>
                      <span className="font-mono text-[9px] text-accent font-semibold tracking-widest">// SECURED FUNNEL</span>
                    </h3>

                    {/* Inquirer Name */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="name" className="font-mono text-[10px] uppercase text-[#CCCCCC] tracking-widest font-semibold flex items-center gap-1.5">
                        <User className="w-3.5 h-3.5 text-accent" /> Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        placeholder="e.g. Sandra Jaseja"
                        className={`w-full bg-[#050505] p-3.5 rounded border text-sm text-white focus:outline-none focus:border-accent transition-colors ${
                          formErrors.name ? "border-red-500/60 focus:border-red-500" : "border-white/10"
                        }`}
                      />
                      {formErrors.name && (
                        <span className="font-mono text-[9px] text-red-400 mt-1">{formErrors.name}</span>
                      )}
                    </div>

                    {/* Email and Business Name Split */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      
                      {/* Email */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="email" className="font-mono text-[10px] uppercase text-[#CCCCCC] tracking-widest font-semibold flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-accent" /> Business Email
                        </label>
                        <input
                          id="email"
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleInputChange}
                          placeholder="hello@company.com"
                          className={`w-full bg-[#050505] p-3.5 rounded border text-sm text-white focus:outline-none focus:border-accent transition-colors ${
                            formErrors.email ? "border-red-500/60 focus:border-red-500" : "border-white/10"
                          }`}
                        />
                        {formErrors.email && (
                          <span className="font-mono text-[9px] text-red-400 mt-1">{formErrors.email}</span>
                        )}
                      </div>

                      {/* Business Name */}
                      <div className="flex flex-col gap-2">
                        <label htmlFor="businessName" className="font-mono text-[10px] uppercase text-[#CCCCCC] tracking-widest font-semibold flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5 text-accent" /> Company / Business Name
                        </label>
                        <input
                          id="businessName"
                          type="text"
                          name="businessName"
                          value={formData.businessName}
                          onChange={handleInputChange}
                          placeholder="e.g. Apollo Dental (Optional)"
                          className="w-full bg-[#050505] p-3.5 rounded border border-white/10 text-sm text-white focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>

                    </div>

                    {/* Services interested selectors */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="serviceInterested" className="font-mono text-[10px] uppercase text-[#CCCCCC] tracking-widest font-semibold flex items-center gap-1.5">
                        <Laptop className="w-3.5 h-3.5 text-accent" /> Primary Service Required
                      </label>
                      <select
                        id="serviceInterested"
                        name="serviceInterested"
                        value={formData.serviceInterested}
                        onChange={handleInputChange}
                        className="w-full bg-[#050505] p-3.5 rounded border border-white/10 text-sm text-white focus:outline-none focus:border-accent transition-colors cursor-pointer"
                      >
                        {SERVICES_DATA.map((s) => (
                          <option key={s.id} value={s.title}>
                            {s.title}
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Project details field */}
                    <div className="flex flex-col gap-2">
                      <label htmlFor="projectDetails" className="font-mono text-[10px] uppercase text-[#CCCCCC] tracking-widest font-semibold flex items-center gap-1.5">
                        <HelpCircle className="w-3.5 h-3.5 text-accent" /> Tell Us About Your Objectives
                      </label>
                      <textarea
                        id="projectDetails"
                        name="projectDetails"
                        rows={4}
                        value={formData.projectDetails}
                        onChange={handleInputChange}
                        placeholder="Define your timelines, current visual challenges, what video systems you need us to craft, or website parameters..."
                        className={`w-full bg-[#050505] p-3.5 rounded border text-sm text-white focus:outline-none focus:border-accent transition-colors resize-none ${
                          formErrors.projectDetails ? "border-red-500/60 focus:border-red-500" : "border-white/10"
                        }`}
                      />
                      {formErrors.projectDetails && (
                        <span className="font-mono text-[9px] text-red-400 mt-1">{formErrors.projectDetails}</span>
                      )}
                    </div>

                    {/* Action button */}
                    <button
                      id="submit-inquiry-btn"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-4 text-center rounded bg-accent hover:shadow-[0_0_25px_rgba(4,121,246,0.6)] font-sans font-bold text-xs tracking-widest uppercase transition-all duration-300 flex items-center justify-center gap-3 text-white cursor-pointer disabled:bg-accent/65"
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="w-4.5 h-4.5 animate-spin" />
                          <span>Generating Parameter Protocol...</span>
                        </>
                      ) : (
                        <>
                          <span>Submit Project Inquiry</span>
                          <ArrowRight className="w-4 h-4 text-white" />
                        </>
                      )}
                    </button>

                    {/* Copy secure parameters note */}
                    <div className="font-mono text-[9.5px] text-[#A1A1AA] text-center mt-2 flex items-center justify-center gap-1.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>SANAVX guarantees client confidentiality on all submitted strategic data.</span>
                    </div>

                  </form>
                </motion.div>
              ) : (
                <motion.div
                  id="contact-form-success"
                  className="bg-black border border-accent/40 rounded-lg p-10 sm:p-12 text-center flex flex-col items-center justify-center min-h-[480px] shadow-[0_0_30px_rgba(4,121,246,0.15)]"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="relative mb-6">
                    <div className="absolute inset-x-0 inset-y-0 bg-accent/40 rounded-full blur-xl animate-pulse" />
                    <CheckCircle2 className="w-16 h-16 text-accent relative z-10" />
                  </div>

                  <span className="font-mono text-xs uppercase tracking-[0.3em] text-accent font-semibold mb-2 block">
                    INQUIRY SUBMITTED SUCCESSFULLY
                  </span>
                  
                  <h3 className="font-display font-black text-3xl text-white tracking-tight mb-4">
                    Thank You, {formData.name}
                  </h3>

                  <p className="max-w-md font-sans text-xs sm:text-sm text-text-secondary leading-relaxed tracking-wide mb-8">
                    We have successfully captured your parameters for <strong className="text-white font-medium">{formData.serviceInterested}</strong>. A fractional creative director from our staff will email you at <strong className="text-white font-medium">{formData.email}</strong> within the next 4 to 6 business hours.
                  </p>

                  <div className="bg-surface-card border border-white/5 rounded p-6 text-left w-full max-w-md flex flex-col gap-3 mb-8">
                    <span className="font-mono text-[9px] text-[#A1A1AA] uppercase tracking-wider block pb-2 border-b border-white/5">SUBMISSION PROTOCOL SUMMARY:</span>
                    <div className="text-[11px] font-mono leading-normal text-white">
                      <div><strong className="text-accent">CLIENT NAME:</strong> {formData.name}</div>
                      {formData.businessName && <div><strong className="text-accent">COMPANY:</strong> {formData.businessName}</div>}
                      <div><strong className="text-accent">REQUEST PATH:</strong> {formData.serviceInterested}</div>
                      <div className="mt-2 text-text-secondary italic">"{formData.projectDetails}"</div>
                    </div>
                  </div>

                  <button
                    id="submit-another-btn"
                    onClick={() => {
                      setIsSuccess(false);
                      setFormData({
                        name: "",
                        email: "",
                        businessName: "",
                        serviceInterested: "Social Media Management",
                        projectDetails: ""
                      });
                    }}
                    className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded font-mono text-[10px] uppercase text-white tracking-widest transition-all cursor-pointer"
                  >
                    Submit Another parameter inquiry
                  </button>

                </motion.div>
              )}
            </AnimatePresence>
          </div>

        </div>
      </div>
    </section>
  );
}
