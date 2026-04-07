import TaxidermyDetailClient from "./TaxidermyDetailClient";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function TaxidermyDetailPage({ params }: Props) {
  const { id } = await params;
  return <TaxidermyDetailClient id={id} />;
}
