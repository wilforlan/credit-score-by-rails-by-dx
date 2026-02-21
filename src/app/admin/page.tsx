"use client";

import { useState } from "react";
import { ApplicantForm } from "@/components/admin/applicant-form";
import { ApplicantList } from "@/components/admin/applicant-list";
import { LogoutButton } from "@/components/admin/logout-button";
import { Card, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AdminPage() {
  const [refreshKey, setRefreshKey] = useState(0);
  const [seeding, setSeeding] = useState(false);

  const onApplicantSubmitted = () => {
    setRefreshKey((k) => k + 1);
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await fetch("/api/seed", { method: "POST" });
      onApplicantSubmitted();
    } finally {
      setSeeding(false);
    }
  };

  return (
    <div className="mx-auto max-w-6xl space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Admin Portal</h1>
          <p className="mt-2 text-slate-600">
            Collect applicant information and generate credit scores
          </p>
        </div>
        <div className="flex items-center gap-2">
          <LogoutButton />
          <Button
          variant="outline"
          onClick={handleSeed}
          isLoading={seeding}
        >
          Load Sample Data
          </Button>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="New Applicant"
              subtitle="Enter the applicant's financial and employment details"
            />
            <ApplicantForm onSuccess={onApplicantSubmitted} />
          </Card>
        </div>

        <div className="lg:col-span-3">
          <ApplicantList key={refreshKey} />
        </div>
      </div>
    </div>
  );
}
