import type { Metadata } from "next";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { UaeRentalPage } from "@/features/uae-rental/uae-rental-page";
import { buildFaqPageJsonLd } from "@/lib/schema/faq-json-ld";
import { buildServiceJsonLd } from "@/lib/schema/service-json-ld";
import { buildMetadata } from "@/lib/seo/og";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return buildMetadata(locale, "/generator-rental-uae");
}

export default async function GeneratorRentalUaePage({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	setRequestLocale(locale);

	const t = await getTranslations({ locale, namespace: "uae" });
	const faqs = t.raw("faq.items") as Array<{
		question: string;
		answer: string;
	}>;

	const serviceJsonLd = buildServiceJsonLd({
		slug: "generator-rental-uae",
		name: "Generator Rental UAE | Diesel & Silent Generators – Energex",
		description:
			"Looking for generator rental in UAE? Energex offers diesel and silent generators from 20 to 1500 kVA for commercial, industrial, construction and event power needs.",
		locale,
		serviceType: "Generator Rental UAE",
	});
	const faqJsonLd = buildFaqPageJsonLd(faqs);

	return (
		<>
			<script id="uae-service-schema" type="application/ld+json">
				{JSON.stringify(serviceJsonLd)}
			</script>
			<script id="uae-faq-schema" type="application/ld+json">
				{JSON.stringify(faqJsonLd)}
			</script>
			<UaeRentalPage />
		</>
	);
}
