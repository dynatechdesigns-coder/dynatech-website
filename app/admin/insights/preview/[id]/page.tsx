import type { Metadata } from "next";
import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { InsightArticle } from "@/app/components/InsightsContent";
import { SESSION_COOKIE, verifySession } from "@/lib/auth";
import { getContent } from "@/lib/content";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Private article preview",
  robots: { index: false, follow: false },
};

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const cookie = (await cookies()).get(SESSION_COOKIE)?.value;
  if (!(await verifySession(cookie))) redirect("/admin/login");

  const { id } = await params;
  const { insights } = await getContent();
  const article = insights.find(item => item.id === id);
  if (!article) notFound();

  return (
    <main className="section insights-section">
      <div className="container">
        <InsightArticle article={article} preview />
      </div>
    </main>
  );
}
