import { notFound } from "next/navigation";
import { getProById, getServiceBySlug, SERVICES } from "@/data/catalog";
import { ServiceDetailClient } from "@/components/service-detail-client";

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) {
    notFound();
  }
  const leadPro = getProById(service.leadProId);

  return <ServiceDetailClient service={service} leadPro={leadPro} />;
}
