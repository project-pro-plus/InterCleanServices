/**
 * Seeds 3 sample blog posts (published). Safe to run more than once: posts are
 * matched by slug and updated, never duplicated.
 *
 *   npm run seed
 */
import { connectForScript, disconnect } from "./_db";
import { Post } from "../models/Post";
import { AdminAccount } from "../models/AdminAccount";
import { LoginAttempt } from "../models/LoginAttempt";
import { RateLimit } from "../models/RateLimit";

const daysAgo = (n: number) => new Date(Date.now() - n * 24 * 60 * 60 * 1000);

const posts = [
  {
    title: "How often should office and reception sofas be cleaned?",
    slug: "how-often-should-office-sofas-be-cleaned",
    excerpt:
      "Reception and lounge sofas are the first thing visitors sit on. Here is how often to deep clean them, and simple habits that keep them fresh between professional cleans.",
    category: "Upholstery Care",
    featuredImage: "/images/blog/sofa-care.webp",
    seoTitle: "How Often Should Office Sofas Be Cleaned? | Inter Clean",
    seoDescription: "A practical guide to cleaning reception, lobby and lounge sofas in Sri Lanka's climate, plus easy habits to keep fabric and leather seating fresh.",
    publishedAt: daysAgo(2),
    content: `<p>In a corporate building, reception and lounge sofas are used by dozens of people every day. In Sri Lanka's warm, humid climate, sweat, body oils and moisture make dirt cling to the fabric even faster, and visitors notice.</p>
<h2>Our recommended schedule</h2>
<ul>
<li><strong>Every 3 to 6 months</strong> for reception, lobby and waiting-area sofas with heavy daily use.</li>
<li><strong>Every 6 to 12 months</strong> for executive offices, boardrooms and staff lounges.</li>
<li><strong>Before important events</strong> such as audits, client visits or launches.</li>
</ul>
<h2>Signs a sofa needs a professional clean</h2>
<ul>
<li>The fabric looks darker or duller on the seat and armrests than at the back.</li>
<li>There is a stale or musty smell, especially after rain.</li>
<li>You see visible stains, rings or shiny patches from body oils.</li>
</ul>
<h2>Simple habits between cleans</h2>
<ol>
<li>Include sofas in routine vacuuming, using an upholstery attachment.</li>
<li>Blot spills straight away with a clean white cloth. Do not rub, as rubbing spreads the stain.</li>
<li>Turn and rotate removable cushions so they wear evenly.</li>
<li>Keep seating out of strong direct sunlight to prevent fading.</li>
</ol>
<blockquote>Tip: always test any cleaning product on a hidden area first. Some fabrics are not colour-fast and can bleed or fade.</blockquote>
<h2>What a professional clean does differently</h2>
<p>Professional upholstery cleaning uses hot-water extraction or low-moisture methods matched to the fabric, and dedicated cleaners and conditioners for leather. It flushes out the dirt deep inside the fibres rather than pushing it further in, and can be done after hours so seating is ready the next morning.</p>
<p>Need help? <a href="/services/sofa-cleaning">See our sofa cleaning service</a> or <a href="/contact?service=sofa-cleaning#quote">request a free quote</a>.</p>`,
  },
  {
    title: "Office carpet maintenance: a simple plan for high-traffic floors",
    slug: "office-carpet-maintenance-plan",
    excerpt:
      "Commercial carpet is a major investment. A simple maintenance plan keeps it looking good and helps it last for years longer. Here is how to build one.",
    category: "Carpet Care",
    featuredImage: "/images/blog/office-hygiene.webp",
    seoTitle: "Office Carpet Maintenance: A Plan for High-Traffic Floors",
    seoDescription: "How to plan carpet cleaning for offices, banks and hotels: traffic zones, interim cleaning, deep extraction and spot treatment.",
    publishedAt: daysAgo(9),
    content: `<p>Most office carpets do not wear out, they ugly out: grit and soil grind into the busiest routes until the carpet looks tired long before the end of its life. A planned maintenance programme prevents that.</p>
<h2>1. Map your traffic zones</h2>
<ul>
<li><strong>High traffic:</strong> entrances, reception, lift lobbies, main corridors and pantry areas.</li>
<li><strong>Medium traffic:</strong> open-plan work areas and meeting rooms.</li>
<li><strong>Low traffic:</strong> private offices and storage areas.</li>
</ul>
<h2>2. Stop soil at the door</h2>
<p>Most carpet soil is walked in from outside. Good entrance matting, cleaned regularly, keeps a large share of grit off your carpets.</p>
<h2>3. Combine interim and deep cleaning</h2>
<ul>
<li><strong>Interim cleaning</strong> (low-moisture, fast drying) for high-traffic zones every 1 to 3 months.</li>
<li><strong>Deep hot-water extraction</strong> for the whole floor every 6 to 12 months.</li>
<li><strong>Spot treatment</strong> as soon as possible after spills.</li>
</ul>
<h2>4. Schedule around your business</h2>
<p>Professional carpet cleaning can be done in the evening, overnight or at weekends, with air movers to speed drying, so your team returns to a clean, dry floor.</p>
<p>Looking for a reliable partner? <a href="/services/carpet-cleaning">Explore our carpet cleaning services</a>.</p>`,
  },
  {
    title: "Carpet care in humid weather: preventing odour and mould",
    slug: "carpet-care-in-humid-weather",
    excerpt:
      "High humidity and monsoon rains can leave office carpets damp, smelly and at risk of mould. Learn how to protect them, and when to call in professionals.",
    category: "Carpet Care",
    featuredImage: "/images/blog/carpet-care.webp",
    seoTitle: "Carpet Care in Humid Weather: Stop Odour and Mould",
    seoDescription: "How to protect office and commercial carpets from damp, odour and mould during Sri Lanka's humid months and monsoon season.",
    publishedAt: daysAgo(16),
    content: `<p>During the monsoon months, carpets absorb moisture from the air and from wet shoes. If they stay damp, odours and mould can quickly follow.</p>
<h2>Keep moisture under control</h2>
<ul>
<li>Use entrance matting at every door and keep it clean and dry.</li>
<li>Keep air-conditioning or ventilation running, especially in closed rooms.</li>
<li>Deal with spills and leaks quickly and dry the area thoroughly.</li>
</ul>
<h2>Vacuum more often</h2>
<p>Dirt and dust hold moisture. In humid weather, vacuum high-traffic areas more often, and use a vacuum with a good filter to capture fine particles.</p>
<h2>Watch for warning signs</h2>
<p>A musty smell, dark patches near walls or under furniture, or a carpet that feels damp for days are signs that moisture is trapped. Address these early before mould spreads.</p>
<h2>Professional cleaning and fast drying</h2>
<p>Professional extraction cleaning removes the soil that traps moisture, and air movers dry the carpet quickly so it is not left damp. For busy offices we recommend professional carpet cleaning every 3 to 6 months.</p>
<p><a href="/contact?service=carpet-cleaning#quote">Get a free carpet cleaning quote</a>.</p>`,
  },
];

async function main() {
  await connectForScript();
  console.log("Creating indexes...");
  await Promise.all([Post.syncIndexes(), AdminAccount.syncIndexes(), LoginAttempt.syncIndexes(), RateLimit.syncIndexes()]);

  for (const p of posts) {
    await Post.findOneAndUpdate({ slug: p.slug }, { $set: { ...p, status: "published" } }, { upsert: true, runValidators: true });
    console.log(`  ✓ ${p.title}`);
  }
  console.log(`Seeded ${posts.length} posts.`);
  await disconnect();
}

main().catch(async (err) => {
  console.error("Seed failed:", err instanceof Error ? err.message : err);
  await disconnect();
  process.exit(1);
});
