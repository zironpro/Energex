import type { Metadata } from "next";

import { getTranslations } from "next-intl/server";

import { getFaqs } from "@/features/home/data/faq";
import { HomePage } from "@/features/home/page";
import { buildFaqPageJsonLd } from "@/lib/schema/faq-json-ld";
import { buildHomeStructuredDataGraph } from "@/lib/schema/home-json-ld";
import { buildMetadata } from "@/lib/seo/og";

export async function generateMetadata({
	params,
}: {
	params: Promise<{ locale: string }>;
}): Promise<Metadata> {
	const { locale } = await params;
	return buildMetadata(locale, "/");
}

export default async function Home({
	params,
}: {
	params: Promise<{ locale: string }>;
}) {
	const { locale } = await params;
	const tFaq = await getTranslations({ locale, namespace: "home.FAQ" });
	const faqs = getFaqs(tFaq);

	const homeJsonLd = buildHomeStructuredDataGraph(locale);
	const faqJsonLd = buildFaqPageJsonLd(faqs);

	return (
		<>
			<script id="home-schema" type="application/ld+json">
				{JSON.stringify(homeJsonLd)}
			</script>
			<script id="home-faq-schema" type="application/ld+json">
				{JSON.stringify(faqJsonLd)}
			</script>
			<HomePage />
		</>
	);
}
