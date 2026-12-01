import SiteHeader from "@/components/SiteHeader";

export const metadata = {
  title: "Our Story — Glamour Store",
  description: "A considered wardrobe, made for the everyday moments that become everything.",
};

const principles = [
  {
    number: "01",
    title: "A little less, a lot more.",
    copy: "We choose pieces for how they feel to wear and how naturally they find a place in your life.",
  },
  {
    number: "02",
    title: "Room to make it yours.",
    copy: "Personal style is personal. Our collection is a starting point, with space for your own point of view.",
  },
  {
    number: "03",
    title: "Good things, worn often.",
    copy: "The best pieces are the ones you reach for again. We look for ease, thoughtful shapes, and everyday versatility.",
  },
];

export default function StoryPage() {
  return (
    <main className="story-page">
      <SiteHeader />
      <section className="story-hero" aria-labelledby="story-title">
        <div className="story-hero__copy">
          <p className="eyebrow">GLAMOUR STORE / OUR STORY</p>
          <h1 id="story-title">Getting dressed should feel like <em>coming back to yourself.</em></h1>
          <p>Thoughtful pieces for the everyday moments that become everything. A wardrobe with room to move, feel, and make your own.</p>
          <a className="button button--dark" href="/shop">Discover the collection <span aria-hidden="true">↗</span></a>
        </div>
        <div className="story-hero__image" role="img" aria-label="A considered fashion look in warm natural light" />
      </section>

      <section className="story-manifesto">
        <p className="eyebrow">A little less, a lot more</p>
        <h2>Considered shapes.<br /><em>Room to make them your own.</em></h2>
        <p>We believe getting dressed should feel like coming back to yourself. Thoughtful choices, honest materials, and the freedom to wear them your way.</p>
      </section>

      <section className="story-principles" aria-label="What matters to us">
        <div className="story-principles__heading">
          <p className="eyebrow">What matters to us</p>
          <h2>Made for <em>real life.</em></h2>
        </div>
        <div className="story-principles__grid">
          {principles.map((principle) => (
            <article className="story-principle" key={principle.number}>
              <span>{principle.number}</span>
              <h3>{principle.title}</h3>
              <p>{principle.copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="story-closing">
        <p className="eyebrow">Your wardrobe, your point of view</p>
        <p>Fewer things.<br /><em>Better stories.</em></p>
        <a className="button button--light" href="/shop">Find your everyday <span aria-hidden="true">↗</span></a>
      </section>

      <footer className="site-footer">
        <p>Good things, worn often.</p>
        <span>© 2026 GLAMOUR STORE</span>
      </footer>
    </main>
  );
}
