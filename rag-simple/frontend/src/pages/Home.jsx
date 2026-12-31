import { ArrowDown, ArrowRight, ArrowUpRight, Bone, Heart, Leaf, PawPrint, Sparkles, Sun } from "lucide-react";
import Link from "../components/Link";

const heroImage = "/images/heroimage.jpg";
const groomingImage = "/images/groom1.jpg";
const treatImage = "/images/treats.jpg";

const highlights = [
  { icon: Sun, title: "Room to roam", copy: "Play with pals, at their own pace." },
  { icon: Heart, title: "Care that notices", copy: "Thoughtful people, little details." },
  { icon: Leaf, title: "Good stuff, always", copy: "Gentle grooming and feel-good bites." },
];

const previews = [
  {
    variant: "green",
    image: "/images/daycare.jpg",
    icon: Sun,
    title: "Day care",
    text: "Play, sniff, snooze, repeat—with a good crew keeping an eye on the fun.",
    label: "Learn about day care",
  },
  {
    variant: "peach",
    image: "/images/therapy.jpg",
    icon: Heart,
    title: "Vet-led therapies",
    text: "Thoughtful wellness support, shaped with a certified veterinary professional.",
    label: "Learn about pet therapies",
  },
  {
    variant: "treat",
    image: treatImage,
    icon: Bone,
    title: "Paw Pantry",
    text: "Our own line of quality treats, made for happy snack breaks.",
    label: "Learn about Paw Pantry treats",
  },
];

export default function Home() {
  return (
    <>
      <section className="home-hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> A happy place for dogs, a deep breath for you</div>
          <h1>Good days.<br /><em>Great company.</em></h1>
          <p className="hero-lede">Big play, soft landings, and the kind of care that feels like yours. Their neighborhood clubhouse is waiting.</p>
          <div className="hero-actions">
            <Link href="/contact" className="button button-primary">Find your pup’s place <ArrowUpRight size={16} /></Link>
            <Link href="/services" className="text-link">Take a little tour <ArrowRight size={16} /></Link>
          </div>
          <div className="hero-note"><span className="mini-paw"><PawPrint size={14} /></span> Every dog gets to be a dog here.</div>
        </div>
        <div className="hero-visual">
          <div className="hero-photo-wrap">
            <img src={heroImage} alt="Two happy dogs playing together in a sunlit, cozy lounge" fetchPriority="high" />
            <div className="photo-note"><span className="photo-note-icon"><Sparkles size={16} /></span><span>Good friends.<br /><strong>Great days.</strong></span></div>
          </div>
          <div className="hero-stamp" aria-label="Happy Pups, Happy Days"><span>HAPPY PUPS</span><PawPrint size={20} /><span>HAPPY DAYS</span></div>
          <div className="hero-scroll"><ArrowDown size={14} /> SCROLL A LITTLE</div>
        </div>
      </section>

      <section className="highlight-band" aria-label="What makes Paw and Place special">
        <div className="highlight-inner section-shell">
          {highlights.map(({ icon: Icon, title, copy }) => (
            <div className="highlight-item" key={title}>
              <span className="highlight-icon"><Icon size={19} /></span>
              <span><strong>{title}</strong><small>{copy}</small></span>
            </div>
          ))}
        </div>
      </section>

      <section className="home-intro section-shell section-pad">
        <div className="section-heading-row">
          <div>
            <span className="eyebrow"><span className="eyebrow-line" /> The good-day kind of care</span>
            <h2>They bring the tail. <em>We’ll bring the rest.</em></h2>
          </div>
          {/* <p className="section-intro">A full heart, a clean coat, a slower exhale. We make room for all the little things that help a dog feel at home.</p> */}
        </div>
        <div className="intro-feature">
          <div className="intro-image intro-image-grooming">
            <img src={groomingImage} alt="A relaxed dog enjoying a gentle grooming session" loading="lazy" />
            <span className="image-caption">Care, at their own pace</span>
          </div>
          <div className="intro-story">
            <span className="story-mark"><PawPrint size={20} /></span>
            <span className="eyebrow">A little more than daycare</span>
            <h3>Somewhere between playtime and <em>their happy place.</em></h3>
            <p>We pair playful days with unhurried care—from supervised daycare to gentle grooming and vet-guided wellness support.</p>
            <Link href="/about" className="text-link">Get to know us <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="home-services section-pad">
        <div className="section-shell">
          <div className="section-heading-row service-heading-row">
            <div>
              <span className="eyebrow"><span className="eyebrow-line" /> The whole good-dog routine</span>
              <h2>Care for the <em>whole pup.</em></h2>
            </div>
            <Link href="/services" className="text-link">See everything we do <ArrowRight size={16} /></Link>
          </div>
          <div className="service-preview-grid">
            {previews.map(({ variant, image, icon: Icon, title, text, label }, i) => (
              <article key={title} className={`preview-card preview-card-${variant}`}>
                <img src={image} alt="" loading="lazy" />
                <span className="preview-number">{String(i + 1).padStart(2, "0")}</span>
                <span className="preview-icon"><Icon size={21} /></span>
                <h3>{title}</h3>
                <p>{text}</p>
                <Link href="/services" aria-label={label} className="card-arrow">
                  <ArrowUpRight size={18} />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="home-cta section-shell">
        <div className="cta-sun" aria-hidden="true"><Sun size={35} /></div>
        <div>
          <span className="eyebrow">Come say hi</span>
          <h2>Let’s find their <em>happy place.</em></h2>
          <p>Tell us a little about your dog. We’ll take it from there.</p>
        </div>
        <Link href="/contact" className="button button-light">Plan a visit <ArrowUpRight size={16} /></Link>
      </section>
    </>
  );
}