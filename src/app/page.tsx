import Link from "next/link";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-4xl space-y-12">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight text-slate-900">
          CreditScore NG
        </h1>
        <p className="mt-4 text-lg text-slate-600">
          Transparent, fair credit scoring for employed persons in Nigeria.
          Understand exactly how your score is calculated.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader
            title="Admin Portal"
            subtitle="Collect applicant information and run credit scores"
          />
          <p className="mb-6 text-slate-600">
            Enter applicant financial data, employment details, and banking
            information to generate a credit score based on Nigerian credit
            assessment rules.
          </p>
          <Link href="/admin">
            <Button>Go to Admin</Button>
          </Link>
        </Card>

        <Card>
          <CardHeader
            title="How We Score"
            subtitle="Our scoring methodology in plain language"
          />
          <p className="mb-6 text-slate-600">
            We believe in transparency. See exactly which factors affect your
            credit score and how we weight each one. No hidden rules.
          </p>
          <Link href="/scoring-rules">
            <Button variant="outline">View Scoring Rules</Button>
          </Link>
        </Card>
      </section>

      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="mb-4 text-lg font-semibold text-slate-800">
          Score Range (300 - 850)
        </h2>
        <div className="flex flex-wrap gap-4">
          <div className="flex items-center gap-2">
            <span className="h-3 w-12 rounded bg-red-200" />
            <span className="text-sm text-slate-600">300-579 Poor</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-12 rounded bg-amber-200" />
            <span className="text-sm text-slate-600">580-669 Fair</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-12 rounded bg-lime-200" />
            <span className="text-sm text-slate-600">670-739 Good</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-12 rounded bg-emerald-200" />
            <span className="text-sm text-slate-600">740-799 Very Good</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-3 w-12 rounded bg-emerald-400" />
            <span className="text-sm text-slate-600">800-850 Excellent</span>
          </div>
        </div>
      </section>
    </div>
  );
}
