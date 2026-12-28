import { notFound } from "next/navigation";
import { PROS, SERVICES, getProById } from "@/data/catalog";
import { ProProfileClient } from "@/components/pro-profile-client";

export function generateStaticParams() {
  return PROS.map((p) => ({ id: p.id }));
}

export default async function ProProfilePage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const pro = getProById(id);
  if (!pro) notFound();

  const services = SERVICES.filter((s) => s.leadProId === pro.id);
  return <ProProfileClient pro={pro} services={services} />;
}
