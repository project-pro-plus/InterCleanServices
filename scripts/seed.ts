/**
 * Seeds 3 sample blog posts (published): 1. carpet cleaning, 2. office sofa
 * cleaning, 3. carpet care in humid weather. Safe to run more than once: posts
 * are matched by slug and updated, never duplicated. Earlier sample posts
 * (legacySlugs below) are removed.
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
  // 1. Carpet cleaning - how a professional deep clean works
  {
    title: "Why vacuuming is not enough: how professional office carpet cleaning works",
    slug: "how-professional-office-carpet-cleaning-works",
    excerpt:
      "Daily vacuuming only removes surface dust. Here is what builds up deep inside office carpet, how professional hot-water extraction removes it, and how often your floors need it.",
    category: "Carpet Care",
    featuredImage: "/images/blog/carpet-deep-cleaning.webp",
    seoTitle: "How Professional Office Carpet Cleaning Works | Inter Clean",
    seoDescription: "What vacuuming misses, how hot-water extraction deep cleans commercial carpet step by step, and how often offices in Sri Lanka should book it.",
    publishedAt: daysAgo(2),
    content: `<p>Office carpet looks fine from a distance long after it has stopped being clean. Every day, hundreds of footsteps grind grit, dust, food crumbs and spilled drinks deep into the pile, where no vacuum can reach.</p>
<h2>What vacuuming misses</h2>
<ul>
<li><strong>Ground-in soil:</strong> sharp grit settles at the base of the fibres and slowly cuts them, causing worn, dull traffic lanes.</li>
<li><strong>Oily residue:</strong> body oils, food and pollution form a sticky film that attracts even more dirt.</li>
<li><strong>Old spills:</strong> coffee and tea soak into the backing and can reappear as brown marks.</li>
<li><strong>Fine dust and allergens:</strong> trapped in the pile and released into the air every time someone walks past.</li>
</ul>
<h2>The professional deep-cleaning process</h2>
<ol>
<li><strong>Survey:</strong> the carpet type, high-traffic routes and stains are checked so the right method and products are used.</li>
<li><strong>Pre-vacuum:</strong> a commercial HEPA vacuum removes loose grit before any moisture is applied.</li>
<li><strong>Pre-treatment:</strong> entrances, corridors and spots are sprayed with a cleaning solution that breaks down oily soil.</li>
<li><strong>Agitation:</strong> the solution is worked into the pile to loosen dirt from every side of the fibre.</li>
<li><strong>Hot-water extraction:</strong> hot water is injected into the carpet and immediately extracted, together with the dissolved dirt.</li>
<li><strong>Grooming and drying:</strong> the pile is groomed and air movers are used so the carpet dries evenly and quickly.</li>
</ol>
<blockquote>Tip: professional cleaning can be done in the evening or at the weekend, so the carpet is dry before your team returns.</blockquote>
<h2>Why it is worth it</h2>
<ul>
<li>A brighter, more professional workplace for staff and visitors.</li>
<li>Fewer allergens and less dust in the air.</li>
<li>A longer life for one of the most expensive finishes in your building.</li>
</ul>
<h2>How often should office carpet be deep cleaned?</h2>
<p>As a guide, plan a full deep clean every 6 to 12 months, and more often for entrances, corridors and other high-traffic areas. Busy banks, hotels and customer service halls usually need more frequent attention than private offices.</p>
<p>Ready for fresher floors? <a href="/services/carpet-cleaning">See our carpet cleaning service</a> or <a href="/contact?service=carpet-cleaning#quote">request a free quote</a>.</p>`,
  },
  // 2. Office sofa cleaning
  {
    title: "How often should office and reception sofas be cleaned?",
    slug: "how-often-should-office-sofas-be-cleaned",
    excerpt:
      "Reception and lounge sofas are the first thing visitors sit on. Here is how often to deep clean them, and simple habits that keep them fresh between professional cleans.",
    category: "Upholstery Care",
    featuredImage: "/images/blog/office-sofa-cleaning.webp",
    seoTitle: "How Often Should Office Sofas Be Cleaned? | Inter Clean",
    seoDescription: "A practical guide to cleaning reception, lobby and lounge sofas in Sri Lanka's climate, plus easy habits to keep fabric and leather seating fresh.",
    publishedAt: daysAgo(9),
    content: `<p>In a corporate building, reception and lounge sofas are used by dozens of people every day. In Sri Lanka's warm, humid climate, sweat, body oils and moisture make dirt cling to the fabric even faster, and visitors notice.</p>
<h2>Our recommended schedule</h2>
<ul>
<li><strong>Every 3 to 6 months</strong> for reception, lobby and waiting-area sofas with heavy daily use.</li>
<li><strong>Every 6 to 12 months</strong> for executive offices, boardrooms and staff lounges.</li>
<li><strong>Before important events</strong> such as audits, client visits or launches.</li>
</ul>
<h2>Signs a sofa needs a professional clean</h2>
<ul>
<li>The fabric looks darker or duller on the seats and armrests than at the back.</li>
<li>There is a stale or musty smell, especially after rain.</li>
<li>You see visible stains, rings or shiny patches from body oils.</li>
<li>Leather looks dry, dull or is starting to crack.</li>
</ul>
<h2>Simple habits between cleans</h2>
<ol>
<li>Include sofas in routine vacuuming, using an upholstery attachment.</li>
<li>Blot spills straight away with a clean white cloth. Do not rub, as rubbing spreads the stain.</li>
<li>Turn and rotate removable cushions so they wear evenly.</li>
<li>Keep seating out of strong direct sunlight to prevent fading.</li>
</ol>
<blockquote>Tip: never use general-purpose sprays or wipes on office upholstery without testing a hidden area first. Some fabrics are not colour-fast and leather can lose its finish.</blockquote>
<h2>Fabric and leather need different care</h2>
<p>Fabric sofas are deep cleaned with hot-water extraction or low-moisture methods matched to the fabric, which flush out dirt from deep inside the fibres. Leather is cleaned with dedicated pH-balanced cleaners and then conditioned to keep it supple. Both can be done on-site and after hours, so seating is ready the next morning.</p>
<p>Need help? <a href="/services/sofa-cleaning">See our sofa cleaning service</a> or <a href="/contact?service=sofa-cleaning#quote">request a free quote</a>.</p>`,
  },
  // 3. Carpet care - humidity, odour and mould (a different topic from post 1)
  {
    title: "Carpet care in humid weather: preventing odour and mould",
    slug: "carpet-care-in-humid-weather",
    excerpt:
      "High humidity and monsoon rains can leave office carpets damp, smelly and at risk of mould. Learn how to protect them, and when to call in professionals.",
    category: "Carpet Care",
    featuredImage: "/images/blog/carpet-care-team.webp",
    seoTitle: "Carpet Care in Humid Weather: Stop Odour and Mould",
    seoDescription: "How to protect office and commercial carpets from damp, odour and mould during Sri Lanka's humid months and monsoon season.",
    publishedAt: daysAgo(16),
    content: `<p>During the monsoon months, office carpets absorb moisture from the air and from wet shoes and umbrellas. If they stay damp, musty odours and mould can quickly follow, especially in rooms that are closed overnight.</p>
<h2>Keep moisture out at the entrance</h2>
<ul>
<li>Use long entrance mats at every door so shoes dry before they reach the carpet.</li>
<li>Provide umbrella stands or bags at reception.</li>
<li>Clean and dry entrance mats regularly; a soaked mat stops working.</li>
</ul>
<h2>Keep the air moving</h2>
<ul>
<li>Run air-conditioning or ventilation in meeting rooms and storerooms, not just open-plan areas.</li>
<li>Avoid placing heavy furniture flat against damp external walls.</li>
<li>Report roof, window and pipe leaks straight away.</li>
</ul>
<h2>Watch for warning signs</h2>
<p>A musty smell, dark patches near walls or under furniture, or a carpet that still feels damp a day after a spill are signs that moisture is trapped below the surface. Deal with these early, before mould spreads into the backing.</p>
<h2>When to call in professionals</h2>
<ul>
<li>After a leak or flood that has soaked through to the backing.</li>
<li>When an odour remains after the surface has dried.</li>
<li>When dark patches or spots keep coming back in the same place.</li>
</ul>
<p>Professional extraction cleaning removes the moisture-holding soil and residue from deep in the pile, and air movers dry the carpet quickly and evenly so it is not left damp.</p>
<p><a href="/contact?service=carpet-cleaning#quote">Get a free carpet cleaning quote</a>.</p>`,
  },
];

async function main() {
  await connectForScript();
  console.log("Creating indexes...");
  await Promise.all([Post.syncIndexes(), AdminAccount.syncIndexes(), LoginAttempt.syncIndexes(), RateLimit.syncIndexes()]);

  // Remove earlier sample posts that were replaced by the posts above.
  const legacySlugs = ["how-often-should-you-deep-clean-your-sofa", "office-hygiene-checklist-10-areas", "office-carpet-maintenance-plan"];
  const removed = await Post.deleteMany({ slug: { $in: legacySlugs } });
  if (removed.deletedCount) console.log(`  - removed ${removed.deletedCount} old sample post(s)`);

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
