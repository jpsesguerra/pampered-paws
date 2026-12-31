import { AppointmentInquiryForm } from "@/components/sections/AppointmentForm/AppointmentInquiryForm";
import { getLocations } from "@/sanity/lib/locations";

export default async function RequestAppointmentPage({
  searchParams,
}: {
  searchParams: Promise<{ location?: string }>;
}) {
  const [{ location }, locations] = await Promise.all([searchParams, getLocations()]);

  return <AppointmentInquiryForm locations={locations} initialLocationSlug={location} />;
}
