import { Link } from "react-router-dom";
import { ArrowRight, BookOpenCheck, FileSearch, Lock, Scale, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const trust = [
  {
    icon: BookOpenCheck,
    title: "Grounded in the official text",
    text: "Answers come from the bare acts, not the model's memory, so section numbers aren't made up.",
  },
  {
    icon: ShieldCheck,
    title: "1,429 verified mappings",
    text: "IPC ↔ BNS, CrPC ↔ BNSS and Evidence Act ↔ BSA, each with a human-verified flag.",
  },
  {
    icon: Lock,
    title: "Your case stays private",
    text: "Only the question, section numbers and dates are sent. Never names, Aadhaar, documents or notes.",
  },
];

/** Home page section introducing the Nyaya-RAG legal assistant. */
export function NyayaRag() {
  return (
    <section id="nyaya-rag" className="py-20 scroll-mt-20">
      <div className="container mx-auto px-4">
        {/* Intro + sample answer */}
        <div className="grid gap-10 lg:grid-cols-2 lg:items-center">
          <div>
            <div className="inline-flex items-center gap-2 mb-4 rounded-full border border-border bg-secondary/80 px-3 py-1 text-sm font-medium">
              <Sparkles className="h-4 w-4 text-primary" />
              Nyaya-RAG
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
              The new criminal laws, explained with citations you can check
            </h2>
            <p className="text-lg text-muted-foreground mb-4">
              On 1 July 2024, the IPC, CrPC and Evidence Act were replaced by the BNS, BNSS and BSA, and
              almost every section number changed. Case files, FIRs and judgments still use the old numbers.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Nyaya-RAG is the law engine behind Legal-Ease's legal assistant. Ask in plain English, or give
              an old section number, and it tells you what applies today, citing the exact sections.
            </p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Button asChild className="rounded-full">
                <Link to="/chat">Try the legal assistant <ArrowRight className="ml-2 h-4 w-4" /></Link>
              </Button>
            </div>
          </div>

          {/* Illustration of an answer */}
          <div className="rounded-xl border border-border bg-background p-6 shadow-sm">
            <p className="text-xs font-medium text-muted-foreground mb-3">Example answer</p>
            <div className="rounded-lg bg-secondary/60 px-4 py-3 text-sm mb-4">
              What is IPC 302 under the new law?
            </div>
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="rounded-md border border-border px-3 py-2 font-mono text-sm">IPC 302</span>
              <ArrowRight className="h-4 w-4 text-muted-foreground" />
              <span className="rounded-md bg-primary text-primary-foreground px-3 py-2 font-mono text-sm">BNS 103</span>
              <span className="text-sm text-muted-foreground">Murder</span>
            </div>
            <p className="text-sm mb-4">
              For an offence committed on or after 1 July 2024, the Bharatiya Nyaya Sanhita applies.
              The punishment for murder is in <span className="font-medium">Section 103</span>, which replaces IPC Section 302.
            </p>
            <div className="flex flex-wrap gap-2 text-xs">
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-primary"><FileSearch className="h-3 w-3" /> Cites: BNS s.103</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-primary"><ShieldCheck className="h-3 w-3" /> Verified mapping</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2.5 py-1 text-primary"><Scale className="h-3 w-3" /> Law in force: BNS</span>
            </div>
          </div>
        </div>

        {/* Why it can be trusted */}
        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {trust.map((t) => (
            <div key={t.title} className="flex gap-4">
              <div className="h-12 w-12 shrink-0 rounded-full bg-primary/10 flex items-center justify-center">
                <t.icon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="font-semibold mb-1">{t.title}</p>
                <p className="text-sm text-muted-foreground">{t.text}</p>
              </div>
            </div>
          ))}
        </div>

        <p className="mt-10 text-center text-xs text-muted-foreground">
          Covers six acts: IPC, CrPC, Indian Evidence Act, BNS, BNSS and BSA. Nyaya-RAG gives legal
          information, not legal advice. Consult a lawyer about your case.
        </p>
      </div>
    </section>
  );
}
