import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui";

const articles: Record<string, { category: string; title: string; excerpt: string; readingTime: string; body: string[] }> = {
  "ai-marketing-strategy": {
    category: "AI Marketing",
    title: "AI marketing isn’t a tool choice. It’s a strategy choice.",
    excerpt: "A smarter framework for using AI to create useful, measurable growth.",
    readingTime: "6 min read",
    body: ["The best AI marketing work starts with a clear customer problem, not a list of tools.", "Use AI to sharpen research, speed up thoughtful execution, and build better systems around your team. The result should feel more useful to the customer—not less human."],
  },
  "south-korea-study-guide": {
    category: "Study Abroad",
    title: "What students should know before choosing South Korea",
    excerpt: "A practical starting point for selecting the right study pathway.",
    readingTime: "8 min read",
    body: ["South Korea offers a compelling mix of academic quality, modern cities, and international opportunities.", "Before applying, evaluate the programme language, tuition, scholarship eligibility, location, and long-term career fit. A thoughtful shortlist makes the application process much calmer."],
  },
  "automation-audit": {
    category: "Automation",
    title: "The automation audit every growing team needs",
    excerpt: "Find the repeated work that is ready for a smarter system.",
    readingTime: "5 min read",
    body: ["Automation works best when it removes friction from a process that is already understood.", "Start by mapping repeated tasks, handovers, and bottlenecks. Then automate the high-volume, low-judgement work while keeping people involved in decisions that need context."],
  },
};

type PageProps = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) return {};
  return { title: article.title, description: article.excerpt, alternates: { canonical: `/blog/${slug}` } };
}

export default async function BlogArticle({ params }: PageProps) {
  const { slug } = await params;
  const article = articles[slug];
  if (!article) notFound();
  return <main className="shell py-20 sm:py-28"><nav aria-label="Breadcrumb" className="text-sm text-slate-400"><Link href="/blog" className="hover:text-cyan">Insights</Link><span className="mx-2">/</span><span>{article.category}</span></nav><article className="mx-auto mt-10 max-w-3xl"><p className="eyebrow">{article.category} · {article.readingTime}</p><h1 className="headline mt-5 text-5xl leading-tight sm:text-7xl">{article.title}</h1><p className="muted mt-6 text-xl leading-8">{article.excerpt}</p><div className="my-12 h-px bg-white/10"/>{article.body.map(paragraph => <p key={paragraph} className="mb-6 text-lg leading-8 text-slate-300">{paragraph}</p>)}<div className="glass mt-12 rounded-3xl p-7"><p className="text-xl font-semibold">Want a clearer plan?</p><p className="muted mt-2">Let’s talk about your next move.</p><div className="mt-5"><Button href="/book">Book a consultation</Button></div></div></article></main>;
}
