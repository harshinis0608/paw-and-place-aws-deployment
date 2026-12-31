import { useState } from "react";
import { ArrowUpRight, Clock3, Mail, MapPin, Phone, Send } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState("idle");
  const [notice, setNotice] = useState("");

  async function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setStatus("sending");
    setNotice("");
    const formData = new FormData(form);
    const payload = Object.fromEntries(formData.entries());

    try {
      const response = await fetch("http://localhost:4000/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "We couldn’t send that just now. Please try again.");
      setStatus("success");
      setNotice(result.message || "Thanks for reaching out. We received your inquiry.");
      form.reset();
    } catch (error) {
      setStatus("error");
      setNotice(error instanceof Error ? error.message : "Something went wrong. Please try again.");
    }
  }

  return (
    <>
      <section className="contact-hero section-shell"><span className="eyebrow"><span className="eyebrow-line" /> Contact us</span><h1>Let’s talk about <em>your pup.</em></h1><p>Big question or small detail, we’re all ears. Tell us what you’re looking for and we’ll help you find a good fit.</p></section>
      <section className="contact-content section-shell">
        <div className="contact-details"><span className="eyebrow">A few ways to say hello</span><h2>We can’t wait to <em>meet you both.</em></h2><p>Have a question about care, a first visit, or Paw Pantry treats? Leave us a note or use the sample details below.</p>
          <div className="contact-detail-list">
            <a href="mailto:harshinis0608@gmail.com" className="contact-detail"><span className="contact-detail-icon"><Mail size={18} /></span><span><small>Email us</small><strong>harshinis0608@gmail.com</strong></span><ArrowUpRight size={15} /></a>
            <a href="tel:+91 7483459128" className="contact-detail"><span className="contact-detail-icon"><Phone size={18} /></span><span><small>Give us a ring</small><strong>+91 7483459128</strong></span><ArrowUpRight size={15} /></a>
            <div className="contact-detail"><span className="contact-detail-icon"><Clock3 size={18} /></span><span><small>Care hours</small><strong>Monday–Saturday · 8am–6pm</strong></span></div>
            <div className="contact-detail"><span className="contact-detail-icon"><MapPin size={18} /></span><span><small>Come by</small><strong>Bangalore</strong></span></div>
          </div>
          <p className="demo-details-note">Sample contact details—swap in your business’s real email, phone, hours, and address.</p>
        </div>
        <div className="contact-form-card"><div className="form-card-heading"><span className="form-sun"><Send size={17} /></span><div><span className="eyebrow">We’re listening</span><h2>Send us a note</h2></div></div>
          <form onSubmit={handleSubmit} className="contact-form">
            <div className="form-field"><label htmlFor="name">Your name <span>*</span></label><input id="name" name="name" type="text" placeholder="e.g. Jamie Parker" autoComplete="name" required minLength={2} maxLength={80} /></div>
            <div className="form-field"><label htmlFor="email">Email address <span>*</span></label><input id="email" name="email" type="email" placeholder="you@example.com" autoComplete="email" required maxLength={254} /></div>
            <div className="form-field"><label htmlFor="dogName">Your dog’s name</label><input id="dogName" name="dogName" type="text" placeholder="The very important one" maxLength={80} /></div>
            <div className="form-field"><label htmlFor="service">What are you curious about? <span>*</span></label><select id="service" name="service" defaultValue="" required><option value="" disabled>Choose a topic</option><option>Day care</option><option>Bathing</option><option>Hair cuts</option><option>Pet therapies</option><option>Paw Pantry treats</option><option>Something else</option></select></div>
            <div className="form-field form-field-full"><label htmlFor="message">Your message <span>*</span></label><textarea id="message" name="message" placeholder="Tell us a little about what you need…" required minLength={3} maxLength={1200} rows={4} /></div>
            {notice && <div className={`form-notice ${status === "error" ? "is-error" : "is-success"}`} role={status === "error" ? "alert" : "status"}>{notice}</div>}
            <button type="submit" className="button button-primary form-submit" disabled={status === "sending"}>{status === "sending" ? "Sending your note…" : "Send your note"}<ArrowUpRight size={16} /></button>
          </form>
          <p className="form-footnote">This preview acknowledges submissions but doesn’t yet deliver or store them. Connect an inbox or database before using the form with customers.</p>
        </div>
      </section>
    </>
  );
}
