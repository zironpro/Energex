"use client";

import Image from "next/image";

import { useTranslations } from "next-intl";

import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import { Link } from "@/i18n/navigation";

interface LabeledItem {
	label: string;
	text: string;
}

interface EmirateCard {
	title: string;
	description: string;
	linkText: string;
	href: string;
}

interface FaqItem {
	question: string;
	answer: string;
}

const textLink =
	"font-medium text-blue-700 underline underline-offset-4 hover:text-blue-900";
const heroLink =
	"font-medium text-white underline underline-offset-4 hover:text-blue-200";
const primaryBtn =
	"inline-block rounded-md bg-blue-600 px-5 py-3 font-semibold text-white text-sm hover:bg-blue-500";
const sectionPad = "px-6 py-16 lg:px-16";
const h2Class = "mb-4 font-bold text-2xl text-slate-900 md:text-3xl";
const bodyText = "text-slate-600 leading-relaxed";
const smallLabel = "mb-2 text-slate-500 text-sm";

function BulletList({ items }: { items: string[] }) {
	return (
		<ul className="list-disc space-y-2 ps-5 text-slate-700 text-sm marker:text-blue-700">
			{items.map((item) => (
				<li key={item}>{item}</li>
			))}
		</ul>
	);
}

export function UaeRentalPage() {
	useSmoothScroll();
	const t = useTranslations("uae");

	const servicesList = t.raw("servicesAcross.items") as string[];
	const dieselItems = t.raw("dieselAndSilent.diesel.items") as string[];
	const silentItems = t.raw("dieselAndSilent.silent.items") as string[];
	const highCapItems = t.raw("highCapacity.items") as string[];
	const commercialItems = t.raw(
		"commercialAndEvent.commercial.items"
	) as string[];
	const eventItems = t.raw("commercialAndEvent.event.items") as string[];
	const emirateCards = t.raw("emirates.cards") as EmirateCard[];
	const howToChooseItems = t.raw(
		"selectionAndWhy.howToChoose.items"
	) as LabeledItem[];
	const whyChooseItems = t.raw(
		"selectionAndWhy.whyChoose.items"
	) as LabeledItem[];
	const faqs = t.raw("faq.items") as FaqItem[];

	return (
		<main className="min-h-screen bg-white text-slate-900">
			{/* HERO */}
			<section className="relative overflow-hidden bg-slate-950 px-6 pt-32 pb-16 text-white lg:px-16 lg:pt-40 lg:pb-20">
				<div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-[0.04]">
					<svg className="h-[44rem] w-auto fill-white" viewBox="0 0 210 126">
						<g>
							<polygon points="135.83 54.08 139.67 57.16 203.21 4.92 203.21 0 152.97 0 135.83 13.92 135.83 54.08" />
							<polygon points="73.35 71.08 69.52 68.01 6.04 120.21 6.04 125.12 56.23 125.12 73.35 111.21 73.35 71.08" />
							<polygon points="0 0 152.68 125.12 209.36 125.12 56.4 0 0 0" />
						</g>
					</svg>
				</div>
				<div className="container relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
					<div>
						<p className="mb-3 text-blue-200 text-sm">{t("hero.badge")}</p>
						<h1 className="mb-6 font-bold text-3xl leading-tight sm:text-4xl lg:text-5xl">
							{t("hero.h1")}
						</h1>
						<p className="mb-8 text-slate-300 leading-relaxed">
							{t("hero.p1")}
						</p>

						<div className="flex flex-wrap gap-3">
							<Link className={primaryBtn} href="/contact">
								{t("hero.ctaQuote")}
							</Link>
							<a
								className="inline-block rounded-md border border-white/40 px-5 py-3 font-semibold text-sm hover:bg-white/10"
								dir="ltr"
								href="tel:+971502335477"
							>
								{t("hero.ctaCallPrimary")}
							</a>
							<a
								className="inline-block rounded-md border border-white/40 px-5 py-3 font-semibold text-sm hover:bg-white/10"
								dir="ltr"
								href="tel:+971504247078"
							>
								{t("hero.ctaCallAlt")}
							</a>
						</div>
					</div>

					<div className="overflow-hidden rounded-md border border-white/15 bg-slate-900">
						<div className="relative aspect-[16/9] w-full">
							<Image
								alt={t("hero.h1")}
								className="object-cover"
								fill
								priority
								sizes="(max-width: 1024px) 100vw, 50vw"
								src="/images/generator-rental-uae-cover.webp"
							/>
						</div>
						<dl className="grid grid-cols-3 divide-x divide-white/15 border-white/15 border-t text-center rtl:divide-x-reverse">
							<div className="p-4">
								<dt className="text-slate-400 text-xs">
									{t("hero.stats.capacityLabel")}
								</dt>
								<dd className="mt-1 font-semibold text-sm">
									{t("hero.stats.capacityValue")}
								</dd>
							</div>
							<div className="p-4">
								<dt className="text-slate-400 text-xs">
									{t("hero.stats.coverageLabel")}
								</dt>
								<dd className="mt-1 font-semibold text-sm">
									{t("hero.stats.coverageValue")}
								</dd>
							</div>
							<div className="p-4">
								<dt className="text-slate-400 text-xs">
									{t("hero.stats.supportLabel")}
								</dt>
								<dd className="mt-1 font-semibold text-sm">
									{t("hero.stats.supportValue")}
								</dd>
							</div>
						</dl>
					</div>
				</div>
			</section>

			{/* INTRO: remaining hero copy */}
			<section className="border-slate-200 border-b bg-white px-6 py-14 lg:px-16">
				<div className="container mx-auto max-w-7xl">
					<div className="max-w-3xl space-y-4 text-slate-600 leading-relaxed">
						<p>{t("hero.p2")}</p>
						<p>
							{t.rich("hero.p3", {
								dubai: (chunks) => (
									<Link className={textLink} href="/generator-rental-dubai">
										{chunks}
									</Link>
								),
								abuDhabi: (chunks) => (
									<Link className={textLink} href="/generator-rental-abu-dhabi">
										{chunks}
									</Link>
								),
								sharjah: (chunks) => (
									<Link className={textLink} href="/generator-rental-sharjah">
										{chunks}
									</Link>
								),
							})}
						</p>
					</div>
				</div>
			</section>

			{/* SERVICES ACROSS THE UAE */}
			<section className={sectionPad}>
				<div className="container mx-auto max-w-7xl">
					<div className="mb-8 max-w-3xl">
						<p className={smallLabel}>{t("servicesAcross.badge")}</p>
						<h2 className={h2Class}>{t("servicesAcross.title")}</h2>
						<p className={`mb-4 ${bodyText}`}>{t("servicesAcross.intro1")}</p>
						<p className="font-semibold">{t("servicesAcross.subtitle")}</p>
					</div>

					<ul className="mb-8 grid gap-3 text-slate-700 sm:grid-cols-2 lg:grid-cols-3">
						{servicesList.map((item) => (
							<li
								className="rounded-md border border-slate-200 bg-slate-50 p-4 text-sm"
								key={item}
							>
								{item}
							</li>
						))}
					</ul>

					<p className={`max-w-3xl ${bodyText}`}>
						{t.rich("servicesAcross.outro", {
							solutions: (chunks) => (
								<Link className={textLink} href="/solutions">
									{chunks}
								</Link>
							),
						})}
					</p>
				</div>
			</section>

			{/* DIESEL & SILENT */}
			<section
				className={`border-slate-200 border-t bg-slate-50 ${sectionPad}`}
			>
				<div className="container mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
					<div className="rounded-md border border-slate-200 bg-white p-6 lg:p-8">
						<p className={smallLabel}>{t("dieselAndSilent.diesel.badge")}</p>
						<h2 className={h2Class}>{t("dieselAndSilent.diesel.title")}</h2>
						<p className={`mb-3 ${bodyText}`}>
							{t("dieselAndSilent.diesel.intro")}
						</p>
						<p className={`mb-6 ${bodyText}`}>
							{t("dieselAndSilent.diesel.subtext")}
						</p>
						<h3 className="mb-3 font-semibold">
							{t("dieselAndSilent.diesel.listTitle")}
						</h3>
						<div className="mb-6">
							<BulletList items={dieselItems} />
						</div>
						<Link className={textLink} href="/solutions">
							{t("dieselAndSilent.diesel.cta")}
						</Link>
					</div>

					<div className="rounded-md border border-slate-200 bg-white p-6 lg:p-8">
						<p className={smallLabel}>{t("dieselAndSilent.silent.badge")}</p>
						<h2 className={h2Class}>{t("dieselAndSilent.silent.title")}</h2>
						<p className={`mb-3 ${bodyText}`}>
							{t("dieselAndSilent.silent.intro")}
						</p>
						<p className={`mb-6 ${bodyText}`}>
							{t("dieselAndSilent.silent.subtext")}
						</p>
						<h3 className="mb-3 font-semibold">
							{t("dieselAndSilent.silent.listTitle")}
						</h3>
						<div className="mb-4">
							<BulletList items={silentItems} />
						</div>
						<p className="mb-6 text-slate-500 text-sm">
							{t("dieselAndSilent.silent.outro")}
						</p>
						<Link className={textLink} href="/products">
							{t("dieselAndSilent.silent.cta")}
						</Link>
					</div>
				</div>
			</section>

			{/* HIGH CAPACITY */}
			<section className={`border-slate-200 border-t bg-white ${sectionPad}`}>
				<div className="container mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12">
					<div className="lg:order-2 lg:col-span-7">
						<p className={smallLabel}>{t("highCapacity.badge")}</p>
						<h2 className={h2Class}>{t("highCapacity.title")}</h2>
						<p className={`mb-3 ${bodyText}`}>{t("highCapacity.p1")}</p>
						<p className={`mb-6 ${bodyText}`}>{t("highCapacity.p2")}</p>
						<h3 className="mb-3 font-semibold">
							{t("highCapacity.listTitle")}
						</h3>
						<div className="mb-6">
							<BulletList items={highCapItems} />
						</div>
						<p className={`mb-6 text-sm ${bodyText}`}>
							{t.rich("highCapacity.outro", {
								products: (chunks) => (
									<Link className={textLink} href="/products">
										{chunks}
									</Link>
								),
							})}
						</p>
						<Link
							className={primaryBtn}
							href="/products/1000-kva-prime-power-generator"
						>
							{t("highCapacity.cta")}
						</Link>
					</div>
					<div className="lg:order-1 lg:col-span-5">
						<div className="relative aspect-[4/5] w-full overflow-hidden rounded-md border border-slate-200 bg-slate-100 sm:aspect-[4/3] lg:aspect-[4/5]">
							<Image
								alt="1000 kVA Generator Rental and High-Capacity Power Solutions Energex"
								className="object-cover"
								fill
								sizes="(max-width: 1024px) 100vw, 40vw"
								src="/images/generator-rental-1000kva-fleet.webp"
							/>
						</div>
					</div>
				</div>
			</section>

			{/* COMMERCIAL & EVENT */}
			<section
				className={`border-slate-200 border-t bg-slate-50 ${sectionPad}`}
			>
				<div className="container mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
					<div className="flex flex-col overflow-hidden rounded-md border border-slate-200 bg-white">
						<div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
							<Image
								alt={t("commercialAndEvent.commercial.title")}
								className="object-cover"
								fill
								sizes="(max-width: 1024px) 100vw, 50vw"
								src="/insights/generator-rental-in-dubai.webp"
							/>
						</div>
						<div className="flex flex-1 flex-col p-6 lg:p-8">
							<p className={smallLabel}>
								{t("commercialAndEvent.commercial.badge")}
							</p>
							<h2 className={h2Class}>
								{t("commercialAndEvent.commercial.title")}
							</h2>
							<p className={`mb-3 ${bodyText}`}>
								{t("commercialAndEvent.commercial.intro")}
							</p>
							<p className={`mb-6 ${bodyText}`}>
								{t("commercialAndEvent.commercial.subtext")}
							</p>
							<h3 className="mb-3 font-semibold">
								{t("commercialAndEvent.commercial.listTitle")}
							</h3>
							<div className="mb-6 flex-1">
								<BulletList items={commercialItems} />
							</div>
							<p className={`text-sm ${bodyText}`}>
								{t.rich("commercialAndEvent.commercial.outro", {
									solutions: (chunks) => (
										<Link className={textLink} href="/solutions">
											{chunks}
										</Link>
									),
								})}
							</p>
						</div>
					</div>

					<div className="flex flex-col overflow-hidden rounded-md border border-slate-200 bg-white">
						<div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-900">
							<Image
								alt={t("commercialAndEvent.event.title")}
								className="object-cover"
								fill
								sizes="(max-width: 1024px) 100vw, 50vw"
								src="/insights/generator-rental-for-events-in-dubai.webp"
							/>
						</div>
						<div className="flex flex-1 flex-col p-6 lg:p-8">
							<p className={smallLabel}>{t("commercialAndEvent.event.badge")}</p>
							<h2 className={h2Class}>{t("commercialAndEvent.event.title")}</h2>
							<p className={`mb-3 ${bodyText}`}>
								{t("commercialAndEvent.event.intro")}
							</p>
							<p className={`mb-6 ${bodyText}`}>
								{t("commercialAndEvent.event.subtext")}
							</p>
							<h3 className="mb-3 font-semibold">
								{t("commercialAndEvent.event.listTitle")}
							</h3>
							<div className="mb-6 flex-1">
								<BulletList items={eventItems} />
							</div>
							<p className={`text-sm ${bodyText}`}>
								{t("commercialAndEvent.event.outro")}
							</p>
						</div>
					</div>
				</div>
			</section>

			{/* DURATIONS */}
			<section className="bg-blue-600 px-6 py-16 text-white lg:px-16">
				<div className="container mx-auto max-w-7xl">
					<div className="mb-8 max-w-3xl">
						<h2 className="mb-4 font-bold text-2xl text-white md:text-3xl">
							{t("durations.title")}
						</h2>
						<p className="text-blue-100 leading-relaxed">
							{t("durations.intro")}
						</p>
					</div>
					<div className="mb-8 grid gap-8 md:grid-cols-2">
						<div className="rounded-md border border-white/25 bg-white/10 p-6">
							<h3 className="mb-2 font-semibold text-xl">
								{t("durations.shortTerm.title")}
							</h3>
							<p className="text-blue-100 leading-relaxed">
								{t("durations.shortTerm.description")}
							</p>
						</div>
						<div className="rounded-md border border-white/25 bg-white/10 p-6">
							<h3 className="mb-2 font-semibold text-xl">
								{t("durations.longTerm.title")}
							</h3>
							<p className="text-blue-100 leading-relaxed">
								{t("durations.longTerm.description")}
							</p>
						</div>
					</div>
					<Link
						className="inline-block rounded-md bg-white px-5 py-3 font-semibold text-blue-900 text-sm hover:bg-slate-100"
						href="/solutions"
					>
						{t("durations.cta")}
					</Link>
				</div>
			</section>

			{/* EMIRATES */}
			<section
				className={`border-slate-200 border-t bg-slate-50 ${sectionPad}`}
			>
				<div className="container mx-auto max-w-7xl">
					<div className="mb-8 max-w-3xl">
						<p className={smallLabel}>{t("emirates.badge")}</p>
						<h2 className={h2Class}>{t("emirates.title")}</h2>
						<p className={bodyText}>{t("emirates.intro")}</p>
					</div>

					<div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{emirateCards.map((card) => (
							<div
								className="flex flex-col justify-between rounded-md border border-slate-200 bg-white p-6"
								key={card.title}
							>
								<div>
									<h3 className="mb-2 font-semibold text-lg">{card.title}</h3>
									<p className="mb-4 text-slate-600 text-sm leading-relaxed">
										{card.description}
									</p>
								</div>
								<Link className={`${textLink} text-sm`} href={card.href}>
									{card.linkText}
								</Link>
							</div>
						))}
					</div>
				</div>
			</section>

			{/* HOW TO CHOOSE & WHY CHOOSE */}
			<section className={`border-slate-200 border-t ${sectionPad}`}>
				<div className="container mx-auto grid max-w-7xl gap-12 lg:grid-cols-2">
					<div className="rounded-md border border-slate-200 bg-white p-6 lg:p-8">
						<h2 className={h2Class}>
							{t("selectionAndWhy.howToChoose.title")}
						</h2>
						<p className={`mb-4 ${bodyText}`}>
							{t("selectionAndWhy.howToChoose.intro")}
						</p>
						<h3 className="mb-3 font-semibold">
							{t("selectionAndWhy.howToChoose.listTitle")}
						</h3>
						<dl className="mb-6 space-y-3">
							{howToChooseItems.map((item) => (
								<div
									className="rounded-md border border-slate-200 bg-slate-50 p-4"
									key={item.label}
								>
									<dt className="font-semibold text-blue-700 text-sm">
										{item.label}
									</dt>
									<dd className="text-slate-600 text-sm">{item.text}</dd>
								</div>
							))}
						</dl>
						<p className={`text-sm ${bodyText}`}>
							{t.rich("selectionAndWhy.howToChoose.outro", {
								company: (chunks) => (
									<Link className={textLink} href="/company">
										{chunks}
									</Link>
								),
							})}
						</p>
					</div>

					<div className="rounded-md border border-slate-200 bg-white p-6 lg:p-8">
						<h2 className={h2Class}>{t("selectionAndWhy.whyChoose.title")}</h2>
						<p className={`mb-6 ${bodyText}`}>
							{t("selectionAndWhy.whyChoose.intro")}
						</p>
						<dl className="space-y-4">
							{whyChooseItems.map((item) => (
								<div
									className="rounded-md border border-slate-200 bg-slate-50 p-4"
									key={item.label}
								>
									<dt className="mb-1 font-semibold">{item.label}</dt>
									<dd className="text-slate-600 text-sm leading-relaxed">
										{item.text}
									</dd>
								</div>
							))}
						</dl>
					</div>
				</div>
			</section>

			{/* FAQ */}
			<section className={`border-slate-200 border-t bg-white ${sectionPad}`}>
				<div className="container mx-auto max-w-3xl">
					<h2 className="mb-2 font-bold text-2xl text-slate-900 md:text-3xl">
						{t("faq.title")}
					</h2>
					<p className="mb-8 text-slate-600">{t("faq.subtitle")}</p>

					<Accordion className="flex flex-col gap-3" defaultValue={["faq-0"]}>
						{faqs.map((faq, idx) => (
							<AccordionItem
								className="overflow-hidden rounded-xl border border-slate-200/80 bg-slate-50/50 px-6 transition-all hover:border-blue-300"
								key={faq.question}
								value={`faq-${idx}`}
							>
								<AccordionTrigger className="py-5 text-start font-bold text-base text-slate-900 hover:no-underline md:text-lg [&[data-state=open]>svg]:rotate-180">
									{faq.question}
								</AccordionTrigger>
								<AccordionContent className="pb-5 text-slate-600 text-sm leading-relaxed md:text-base">
									{faq.answer}
								</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
			</section>

			{/* BOTTOM CTA */}
			<section className="relative bg-slate-950 py-16 text-white">
				{/* Background Logo Overflowing */}
				<div className="pointer-events-none absolute inset-0 overflow-hidden opacity-[0.08]">
					<svg
						className="h-full w-full fill-current"
						preserveAspectRatio="xMidYMid slice"
						viewBox="0 0 210 126"
					>
						<g>
							<polygon points="135.83 54.08 139.67 57.16 203.21 4.92 203.21 0 152.97 0 135.83 13.92 135.83 54.08" />
							<polygon points="73.35 71.08 69.52 68.01 6.04 120.21 6.04 125.12 56.23 125.12 73.35 111.21 73.35 71.08" />
							<polygon points="0 0 152.68 125.12 209.36 125.12 56.4 0 0 0" />
						</g>
					</svg>
				</div>

				<div className="container relative z-10 mx-auto flex max-w-7xl flex-col items-center justify-between gap-8 px-6 text-center md:flex-row md:px-12 md:text-start">
					<div className="max-w-2xl">
						<h2 className="mb-4 font-bold text-3xl tracking-tighter md:text-4xl">
							{t("bottomCta.title")}
						</h2>
						<p className="mb-5 font-medium text-base text-slate-400 md:text-lg">
							{t("bottomCta.description")}
						</p>
						<div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-slate-300 text-sm md:justify-start">
							<a
								className="transition-colors hover:text-white hover:underline"
								href="mailto:info@energexequip.ae"
							>
								info@energexequip.ae
							</a>
							<a
								className="transition-colors hover:text-white hover:underline"
								dir="ltr"
								href="tel:+971502335477"
							>
								+971 50 233 5477
							</a>
							<a
								className="transition-colors hover:text-white hover:underline"
								dir="ltr"
								href="tel:+971504247078"
							>
								+971 50 424 7078
							</a>
						</div>
					</div>
					<div className="flex-shrink-0">
						<Button
							className="group flex h-auto cursor-pointer items-center gap-2 rounded-lg bg-blue-600 px-8 py-4 font-bold text-base text-white transition duration-300 hover:-translate-y-1 hover:scale-105 hover:bg-blue-700"
							render={<Link href="/contact" />}
							size="lg"
						>
							{t("bottomCta.buttonText")}
							<Image
								alt="Arrow"
								className="brightness-0 invert transition-transform duration-300 group-hover:translate-x-1 rtl:rotate-180"
								height={20}
								src="/icons/caret-right.svg"
								width={20}
							/>
						</Button>
					</div>
				</div>
			</section>
		</main>
	);
}
