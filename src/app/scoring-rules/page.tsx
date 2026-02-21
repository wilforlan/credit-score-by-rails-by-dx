import { Card, CardHeader } from "@/components/ui/card";
import { SCORING_RULES } from "@/lib/scoring-rules";

export default function ScoringRulesPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-900">
          How We Score Your Credit
        </h1>
        <p className="mt-2 text-lg text-slate-600">
          In plain language. No jargon. You deserve to know exactly how we
          assess your creditworthiness.
        </p>
      </div>

      <Card>
        <CardHeader
          title="Our Promise"
          subtitle="Transparency in credit assessment"
        />
        <p className="text-slate-600">
          CreditScore NG follows credit assessment practices aligned with
          Nigerian financial regulations, including the Credit Reporting Act
          2017. We use the same factors that banks and lenders consider when
          evaluating employed persons for credit. Our scoring model is
          transparent: every factor is weighted and explained below.
        </p>
      </Card>

      <section>
        <h2 className="mb-6 text-xl font-semibold text-slate-800">
          Score Range
        </h2>
        <p className="mb-4 text-slate-600">
          Your credit score falls between 300 and 850. Higher scores indicate
          lower risk to lenders. Here is what each range means:
        </p>
        <div className="space-y-3">
          {SCORING_RULES.grades.map((grade) => (
            <div
              key={grade.label}
              className="flex items-center gap-4 rounded-lg border border-slate-200 bg-white p-4"
            >
              <span
                className={`h-4 w-4 rounded ${
                  grade.label === "Poor"
                    ? "bg-red-300"
                    : grade.label === "Fair"
                      ? "bg-amber-300"
                      : grade.label === "Good"
                        ? "bg-lime-300"
                        : grade.label === "Very Good"
                          ? "bg-emerald-300"
                          : "bg-emerald-500"
                }`}
              />
              <div className="flex-1">
                <span className="font-medium text-slate-800">
                  {grade.range[0]} - {grade.range[1]}: {grade.label}
                </span>
                <p className="text-sm text-slate-500">{grade.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section>
        <h2 className="mb-6 text-xl font-semibold text-slate-800">
          What We Look At (The Six Factors)
        </h2>
        <div className="space-y-6">
          {SCORING_RULES.factors.map((factor) => (
            <Card key={factor.id}>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-slate-800">{factor.name}</h3>
                  <p className="mt-2 text-slate-600">{factor.laymanDescription}</p>
                </div>
                <span className="rounded-full bg-primary-100 px-3 py-1 text-sm font-medium text-primary-800">
                  Up to {factor.maxPoints} points
                </span>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <Card>
        <CardHeader
          title="Debt-to-Income: The Most Important Number"
          subtitle="Why lenders care"
        />
        <p className="text-slate-600">
          Your debt-to-income (DTI) ratio is the percentage of your monthly
          income that goes toward debt payments and essential expenses. In
          Nigeria, lenders generally prefer a DTI of 36% or lower. Some may
          accept up to 50%, but lower is better. A high DTI suggests you may
          struggle to repay new credit. We score you more favourably when your
          DTI is under 36%.
        </p>
      </Card>

      <Card>
        <CardHeader
          title="Employment & Banking"
          subtitle="Stability matters"
        />
        <p className="text-slate-600">
          Confirmed employment with a recognized organization, longer tenure
          with your employer, and an established banking relationship (BVN and
          account age) all signal reliability. Nigerian lenders, including those
          offering payroll loans, typically require confirmed employment and a
          valid BVN. We reflect these requirements in our scoring.
        </p>
      </Card>

      <Card>
        <CardHeader
          title="Payment History"
          subtitle="Your track record"
        />
        <p className="text-slate-600">
          Paying your existing loans, credit cards, and bills on time builds
          trust. Late or missed payments hurt your score. If you have no credit
          history, you will receive a lower score for this factor until you
          build a record. This aligns with how credit bureaus like CreditRegistry
          and FirstCentral assess borrowers in Nigeria.
        </p>
      </Card>
    </div>
  );
}
