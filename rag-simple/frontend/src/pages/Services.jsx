import { ArrowRight, ArrowUpRight, Bath, Bone, HeartPulse, PawPrint, Scissors, Sun } from "lucide-react";
import Link from "../components/Link";

const treatImage = "/images/treats1.jpg";

const services = [
  { number: "01", icon: Sun, title: "Day care", tag: "Play & unwind", text: "A friendly, supervised day with space to romp, sniff around, make a few pals, and recharge between adventures." },
  { number: "02", icon: Bath, title: "Bathing", tag: "Fresh & fluffy", text: "A gentle bath and brush-out made for comfort—because clean can feel cozy, not like a chore." },
  { number: "03", icon: Scissors, title: "Hair cuts", tag: "Tidy & tailored", text: "Thoughtful trims and tidy-ups that keep your dog feeling comfortable and looking like themselves." },
  { number: "04", icon: HeartPulse, title: "Pet therapies", tag: "Vet-guided wellness", text: "A considered offering developed with a certified vet, with an individual approach to your pup’s comfort and care." },
];

export default function Services() {
  return (
    <>
      <section className="services-hero section-shell"><div><span className="eyebrow"><span className="eyebrow-line" /> Our services</span><h1>All the good stuff.<br /><em>One happy place.</em></h1><p>From first playdate to fresh-from-the-bath fluff, we bring their favorite parts of the day together.</p></div><div className="services-hero-mark"><PawPrint size={36} /><span>CARE FOR<br />THE WHOLE PUP</span></div></section>
      <section className="services-list section-shell">
        {services.map(({ number, icon: Icon, title, tag, text }) => <article className="service-row" key={number}><span className="service-row-number">{number}</span><span className="service-row-icon"><Icon size={23} strokeWidth={1.7} /></span><div className="service-row-main"><span className="eyebrow">{tag}</span><h2>{title}</h2><p>{text}</p></div><Link href="/contact" className="service-row-link" aria-label={`Ask us about ${title}`}><ArrowUpRight size={20} /></Link></article>)}
      </section>
      <section className="treat-feature section-shell section-pad">
        <div className="treat-feature-image"><img src={treatImage} alt="Handmade dog biscuits and a simple kraft treat pouch" loading="lazy" /><span className="treat-seal"><Bone size={21} /><small>GOOD<br />SNACKS</small></span></div>
        <div className="treat-feature-copy"><span className="eyebrow"><span className="eyebrow-line" /> From our pantry</span><h2>Every pup deserves <em>good snacks.</em></h2><p>Meet Paw Pantry: our own brand of quality dog treats for the little wins, the big zoomies, and everything in between.</p><ul className="treat-points"><li><span><PawPrint size={14} /></span> Made for dogs, always</li><li><span><PawPrint size={14} /></span> A happy little part of the day</li><li><span><PawPrint size={14} /></span> Ask us what’s in the treat jar</li></ul><Link href="/contact" className="text-link">Ask about Paw Pantry <ArrowRight size={16} /></Link></div>
      </section>
      <section className="service-bottom section-shell"><div><span className="eyebrow">Not sure where to start?</span><h2>Tell us what your pup <em>loves.</em></h2></div><Link href="/contact" className="button button-primary">Let’s make a plan <ArrowUpRight size={16} /></Link></section>
    </>
  );
}
