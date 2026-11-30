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
    title: "How often should you deep clean your sofa?",
    slug: "how-often-should-you-deep-clean-your-sofa",
    excerpt:
      "Your sofa collects dust, body oils, food crumbs and allergens every day. Here is how often to deep clean it, and simple habits that keep it fresh between professional cleans.",
    category: "Upholstery Care",
    featuredImage: "/images/blog/sofa-care.webp",
    seoTitle: "How Often Should You Deep Clean a Sofa? | Inter Clean",
    seoDescription: "A practical guide to sofa cleaning frequency in Sri Lanka's climate, plus easy daily habits to keep fabric and leather sofas fresh.",
    publishedAt: daysAgo(2),
    content: `<p>The sofa is often the most-used piece of furniture in a home. Family members, guests, children and pets use it every day, and in Sri Lanka's warm, humid climate, sweat and moisture make dirt cling to the fabric even faster.</p>
<h2>Our recommended schedule</h2>
<ul>
<li><strong>Every 12 months</strong> for a lightly used sofa in a home without children or pets.</li>
<li><strong>Every 6 months</strong> for family sofas, homes with pets, or anyone with allergies or asthma.</li>
<li><strong>Every 3 to 6 months</strong> for sofas in offices, waiting rooms, hotels and guest houses.</li>
</ul>
<h2>Signs your sofa needs a professional clean</h2>
<ul>
<li>The fabric looks darker or duller on the seat and armrests than at the back.</li>
<li>There is a stale or musty smell, especially after rain.</li>
<li>You see visible stains, rings or shiny patches from body oils.</li>
<li>Allergy symptoms get worse when you sit on it.</li>
</ul>
<h2>Simple habits between cleans</h2>
<ol>
<li>Vacuum the sofa weekly with an upholstery attachment, including under the cushions.</li>
<li>Blot spills straight away with a clean white cloth. Do not rub, as rubbing spreads the stain.</li>
<li>Turn and rotate removable cushions so they wear evenly.</li>
<li>Keep the sofa out of strong direct sunlight to prevent fading.</li>
</ol>
<blockquote>Tip: always test any cleaning product on a hidden area first. Some fabrics are not colour-fast and can bleed or fade.</blockquote>
<h2>What a professional clean does differently</h2>
<p>Professional upholstery cleaning uses hot-water extraction or low-moisture methods matched to your fabric. It flushes out the dirt that is deep inside the fibres and extracts it, rather than pushing it further in. The result is a cleaner, fresher and more hygienic sofa that dries in a few hours.</p>
<p>Need help? <a href="/services/sofa-mattress">See our sofa and mattress cleaning service</a> or <a href="/contact?service=sofa-cleaning#quote">request a free quote</a>.</p>`,
  },
  {
    title: "Office hygiene checklist: 10 areas cleaners should never miss",
    slug: "office-hygiene-checklist-10-areas",
    excerpt:
      "A clean-looking office is not always a hygienic one. Use this 10-point checklist to make sure the high-touch areas that spread germs are cleaned every day.",
    category: "Office Hygiene",
    featuredImage: "/images/blog/office-hygiene.webp",
    seoTitle: "Office Hygiene Checklist: 10 Areas Cleaners Must Not Miss",
    seoDescription: "Keep your team healthy with this 10-point office hygiene checklist covering high-touch points, kitchens, washrooms and shared equipment.",
    publishedAt: daysAgo(9),
    content: `<p>Germs spread fastest through the things many people touch. A good office cleaning programme focuses not only on how the office looks, but on these high-risk areas.</p>
<h2>The 10-point checklist</h2>
<ol>
<li><strong>Door handles and push plates</strong> - including meeting room and washroom doors.</li>
<li><strong>Lift buttons and handrails</strong> - touched by almost everyone, many times a day.</li>
<li><strong>Light switches and access-card readers.</strong></li>
<li><strong>Shared desks and hot desks</strong> - wipe and disinfect between users.</li>
<li><strong>Keyboards, mice and phones</strong> on shared workstations (using suitable products).</li>
<li><strong>Kitchen counters, sinks and tap handles.</strong></li>
<li><strong>Fridge, microwave and kettle handles.</strong></li>
<li><strong>Water dispensers and coffee machines.</strong></li>
<li><strong>Washroom taps, flush handles and soap dispensers.</strong></li>
<li><strong>Meeting room tables and chair arms.</strong></li>
</ol>
<h2>Why colour-coding matters</h2>
<p>Professional cleaners use colour-coded cloths and mops - for example one colour for washrooms, another for kitchens and another for desks. This simple system prevents bacteria from being carried from the washroom to the places where people eat and work.</p>
<h2>Daily, weekly and periodic tasks</h2>
<ul>
<li><strong>Daily:</strong> high-touch points, kitchens, washrooms, bins and floors.</li>
<li><strong>Weekly:</strong> high-level dusting, glass partitions, detailed kitchen cleaning.</li>
<li><strong>Periodic:</strong> carpet shampooing, upholstery cleaning and deep cleaning.</li>
</ul>
<p>Looking for a reliable partner? <a href="/services/office-janitorial">Explore our office and janitorial services</a>.</p>`,
  },
  {
    title: "Carpet care in humid weather: preventing odour and mould",
    slug: "carpet-care-in-humid-weather",
    excerpt:
      "High humidity and monsoon rains can leave carpets damp, smelly and at risk of mould. Learn how to protect carpets and rugs, and when to call in professionals.",
    category: "Carpet Care",
    featuredImage: "/images/blog/carpet-care.webp",
    seoTitle: "Carpet Care in Humid Weather: Stop Odour and Mould",
    seoDescription: "How to protect carpets and rugs from damp, odour and mould during Sri Lanka's humid months and monsoon season.",
    publishedAt: daysAgo(16),
    content: `<p>During the monsoon months, carpets and rugs absorb moisture from the air and from wet shoes. If they stay damp, odours and mould can quickly follow.</p>
<h2>Keep moisture under control</h2>
<ul>
<li>Use doormats at every entrance and ask visitors to wipe their feet.</li>
<li>Run fans or air-conditioning to keep air moving, especially in closed rooms.</li>
<li>Lift rugs off the floor occasionally so both sides can air.</li>
<li>Deal with spills quickly and dry the area thoroughly.</li>
</ul>
<h2>Vacuum more often</h2>
<p>Dirt and dust hold moisture. In humid weather, vacuum high-traffic areas at least twice a week, and use a vacuum with a good filter to capture fine particles.</p>
<h2>Watch for warning signs</h2>
<p>A musty smell, dark patches near walls or under furniture, or a carpet that feels damp for days are signs that moisture is trapped. Address these early before mould spreads.</p>
<h2>Professional cleaning and fast drying</h2>
<p>Professional extraction cleaning removes the soil that traps moisture, and air movers dry the carpet quickly so it is not left damp. We recommend professional carpet cleaning every 6 to 12 months for homes and every 3 to 6 months for busy offices.</p>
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
