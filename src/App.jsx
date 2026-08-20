import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import FeatureCard from "./components/FeatureCard";
import ProfileCard from "./components/ProfileCard";
import SkillCard from "./components/SkillCard";
import ProductCard from "./components/ProductCard";
import TeamCard from "./components/TeamCard";
import Footer from "./components/Footer";
import Button from "./components/Button";

// ---------------------------------------------------------------------------
// Data — every card below is rendered from these arrays with .map().
// No card has its own dedicated component; only the props change.
// ---------------------------------------------------------------------------

const FEATURES = [
  { icon: "🧭", title: "Composable by default", description: "Every UI piece ships as a prop-driven component, ready to be dropped into a new page without edits." },
  { icon: "🗺️", title: "Mapped data flow", description: "Arrays of content pass straight into .map(), so adding a new card is a data change, not a code change." },
  { icon: "🪢", title: "One source of truth", description: "Shared components like Button and ProductCard keep every surface visually and behaviorally consistent." },
  { icon: "⛰️", title: "Built to scale", description: "Add a hundred more products or team members and the layout holds — nothing here is hard-coded." },
];

// Task 1 — Profile cards (same ProfileCard.jsx, three different prop sets)
const PROFILES = [
  {
    name: "Aiman Raza",
    role: "Frontend Engineer",
    university: "Lahore Garrison University",
    image: "https://i.pravatar.cc/150?img=47",
    description: "Focuses on component architecture and turning Figma files into reusable, prop-driven React building blocks.",
  },
  {
    name: "Hassan Tariq",
    role: "UI/UX Designer",
    university: "FAST-NUCES Lahore",
    image: "https://i.pravatar.cc/150?img=12",
    description: "Designs interfaces around real content first, then builds the token system that keeps them consistent.",
  },
  {
    name: "Mahnoor Iqbal",
    role: "Full-Stack Developer",
    university: "University of the Punjab",
    image: "https://i.pravatar.cc/150?img=32",
    description: "Bridges the React front end with Node APIs, with a habit of pushing shared logic into hooks and components.",
  },
];

// Task 2 — Skill cards
const SKILLS = [
  { skillName: "React.js", level: 90, experience: "2+ yrs", icon: "⚛️" },
  { skillName: "Tailwind CSS", level: 85, experience: "1.5 yrs", icon: "🎨" },
  { skillName: "JavaScript (ES6+)", level: 88, experience: "2+ yrs", icon: "🟨" },
  { skillName: "Node.js & Express", level: 75, experience: "1 yr", icon: "🟢" },
  { skillName: "Git & GitHub", level: 92, experience: "2+ yrs", icon: "🔧" },
];

// Task 3 & Mini Project — Product cards
const PRODUCTS = [
  { image: "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?w=500&q=80", name: "Compass CLI", category: "Developer Tools", price: "$29/mo", rating: 4.8, availability: "In Stock", buttonText: "Buy Now" },
  { image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&q=80", name: "Atlas Dashboard", category: "Analytics", price: "$49/mo", rating: 4.6, availability: "In Stock", buttonText: "Buy Now" },
  { image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&q=80", name: "Ridge API Gateway", category: "Infrastructure", price: "$79/mo", rating: 4.9, availability: "Limited", buttonText: "Buy Now" },
  { image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=500&q=80", name: "Contour Design Kit", category: "UI Library", price: "$19/mo", rating: 4.5, availability: "In Stock", buttonText: "Buy Now" },
  { image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=500&q=80", name: "Basecamp Hosting", category: "Cloud", price: "$99/mo", rating: 4.7, availability: "In Stock", buttonText: "Buy Now" },
  { image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=500&q=80", name: "Summit Monitoring", category: "DevOps", price: "$39/mo", rating: 4.4, availability: "Out of Stock", buttonText: "Buy Now" },
];

// Task 5 & Mini Project — Team cards
const TEAM = [
  { name: "Zainab Hussain", position: "Founder & CEO", department: "Leadership", image: "https://i.pravatar.cc/150?img=45", socials: { GitHub: "#", LinkedIn: "#" } },
  { name: "Bilal Ahmed", position: "Head of Engineering", department: "Engineering", image: "https://i.pravatar.cc/150?img=51", socials: { GitHub: "#", Twitter: "#" } },
  { name: "Sana Malik", position: "Product Designer", department: "Design", image: "https://i.pravatar.cc/150?img=25", socials: { LinkedIn: "#", Twitter: "#" } },
  { name: "Usman Farooq", position: "Backend Engineer", department: "Engineering", image: "https://i.pravatar.cc/150?img=15", socials: { GitHub: "#" } },
  { name: "Areeba Siddiqui", position: "Marketing Lead", department: "Growth", image: "https://i.pravatar.cc/150?img=36", socials: { LinkedIn: "#", Twitter: "#" } },
  { name: "Danish Khalid", position: "DevOps Engineer", department: "Infrastructure", image: "https://i.pravatar.cc/150?img=60", socials: { GitHub: "#", LinkedIn: "#" } },
];

function SectionHeading({ eyebrow, title, subtitle }) {
  return (
    <div className="text-center max-w-xl mx-auto mb-12">
      <span className="font-mono text-xs uppercase tracking-widest text-terracotta-400">{eyebrow}</span>
      <h2 className="font-display text-3xl md:text-4xl text-cream-100 mt-2">{title}</h2>
      {subtitle && <p className="text-cream-400 mt-3 text-sm md:text-base">{subtitle}</p>}
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />

      {/* Features — Mini Project */}
      <section id="features" className="max-w-6xl mx-auto px-6 py-20">
        <SectionHeading
          eyebrow="Why Meridian"
          title="Everything reusable, nothing repeated"
          subtitle="Four principles that shape how we build components and how this page was built."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </section>

      {/* Profiles — Task 1 */}
      <section id="profiles" className="max-w-6xl mx-auto px-6 py-20">
        <SectionHeading
          eyebrow="Task 1 · Props Demo"
          title="Meet a few of the builders"
          subtitle="Three ProfileCard instances, same component, different props."
        />
        <div className="grid md:grid-cols-3 gap-6">
          {PROFILES.map((p) => (
            <ProfileCard key={p.name} {...p} />
          ))}
        </div>
      </section>

      {/* Skills — Task 2 */}
      <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
        <SectionHeading
          eyebrow="Task 2 · Props Demo"
          title="Our core tech stack"
          subtitle="Five SkillCard instances mapped from a single skills array."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SKILLS.map((s) => (
            <SkillCard key={s.skillName} {...s} />
          ))}
        </div>
      </section>

      {/* Products — Task 3 & Mini Project */}
      <section id="products" className="max-w-6xl mx-auto px-6 py-20">
        <SectionHeading
          eyebrow="Products & Services"
          title="Tools teams actually ship with"
          subtitle="Six products rendered with .map() over a products array — reusing the same ProductCard."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {PRODUCTS.map((product) => (
            <ProductCard key={product.name} {...product} />
          ))}
        </div>
      </section>

      {/* Team — Task 5 & Mini Project */}
      <section id="team" className="max-w-6xl mx-auto px-6 py-20">
        <SectionHeading
          eyebrow="Task 5 · The Team"
          title="The people behind Meridian"
          subtitle="Six TeamCard instances mapped from a members array, each with its own social links."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-y-10 gap-x-6">
          {TEAM.map((member) => (
            <TeamCard key={member.name} {...member} />
          ))}
        </div>
      </section>

      {/* Closing CTA — reuses Button again with a third variant/context */}
      <section className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="font-display text-3xl md:text-4xl text-cream-100 mb-4">
          Ready to build without repeating yourself?
        </h2>
        <p className="text-cream-400 mb-8">
          Every card on this page is one component. Yours can be too.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <Button text="Contact Us" variant="primary" size="lg" />
          <Button text="Learn More" variant="ghost" size="lg" />
        </div>
      </section>

      <Footer />
    </div>
  );
}
