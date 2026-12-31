import { ArrowRight, Eye, Heart, Leaf, PawPrint, ShieldCheck, Sparkles } from "lucide-react";
import Link from "../components/Link";

const groomingImage = "/images/groom2.jpg";

const values = [
  { icon: Eye, title: "See the whole dog", text: "Energy, boundaries, favorite squeaky toy—we pay attention to the details that help each pup feel safe." },
  { icon: Heart, title: "Care with a soft touch", text: "Kind voices, patient routines, and plenty of chances to pause. Good care should feel good, too." },
  { icon: ShieldCheck, title: "Wellness, thoughtfully guided", text: "Our pet-therapy offering is developed with a certified vet, with your dog’s comfort at the center." },
];

export default function About() {
  return (
    <>
      <section className="page-hero section-shell">
        <div className="page-hero-copy"><span className="eyebrow"><span className="eyebrow-line" /> Our story</span><h1>A little more <em>heart</em> in every day.</h1><p>We believe a dog’s day away should still feel like a day well loved. So we made a place for play, care, and all the little moments in between.</p><Link href="/contact" className="button button-primary">Come meet us <ArrowRight size={16} /></Link></div>
        <div className="page-hero-art"><img src={groomingImage} alt="A calm dog getting gentle, attentive care" /></div>
      </section>

      <section className="about-story section-pad">
        <div className="section-shell about-story-grid">
          <div className="about-story-label"><span className="eyebrow"><span className="eyebrow-line" /> Why Paw &amp; Place</span><span className="story-big-number">A place<br /><em>to just be.</em></span></div>
          <div className="about-story-copy"><span className="story-mark"><Sparkles size={18} /></span><h2>More than a day to fill.<br /><em>Room to feel at home.</em></h2><p>Paw &amp; Place is built around a simple idea: when dogs feel understood, good days follow. We make space for lively play and quiet rest, pair grooming with a gentle touch, and keep wellness guidance close when it matters.</p><p>From the first hello to the last happy stretch of the day, we want your pup to be met with patience, curiosity, and care that feels personal.</p><Link href="/services" className="text-link">Explore our care <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="values-section section-shell section-pad">
        <div className="values-heading"><span className="eyebrow"><span className="eyebrow-line" /> The way we care</span><h2>Little things.<br /><em>Big difference.</em></h2><p>Good care isn’t a checklist. It’s how the whole day feels.</p></div>
        <div className="values-list">{values.map(({ icon: Icon, title, text }, index) => <article className="value-card" key={title}><span className="value-index">0{index + 1}</span><span className="value-icon"><Icon size={20} /></span><div><h3>{title}</h3><p>{text}</p></div></article>)}</div>
      </section>

      <section className="about-note section-shell"><div className="about-note-icon"><Leaf size={21} /></div><div><span className="eyebrow">Good care keeps growing</span><h2>Different dogs. <em>Different good days.</em></h2><p>We’ll always take the time to learn what helps your dog settle in, find their people, and head home feeling like themselves.</p></div><Link href="/contact" className="button button-primary">Tell us about your pup <ArrowRight size={16} /></Link></section>
    </>
  );
}
