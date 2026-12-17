"use client";

import { useState } from "react";

import { Phone, X } from "lucide-react";

import { Link } from "@/i18n/navigation";

const WhatsappIcon = (props: React.SVGProps<SVGSVGElement>) => (
	<svg
		fill="currentColor"
		viewBox="0 0 24 24"
		xmlns="http://www.w3.org/2000/svg"
		{...props}
	>
		<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z" />
	</svg>
);

export function FloatingCallButton() {
	const [showNumbers, setShowNumbers] = useState(false);

	return (
		<div
			className="fixed right-6 bottom-6 z-50 flex flex-col items-end gap-3 motion-safe:animate-[floatIn_0.5s_cubic-bezier(0.175,0.885,0.32,1.275)_1s_both]"
			dir="ltr"
		>
			{/* Call Options Popover */}
			{showNumbers && (
				<div className="mb-1 flex flex-col gap-2 rounded-2xl border border-slate-200 bg-white p-2.5 shadow-2xl">
					<a
						className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 font-semibold text-slate-800 text-sm transition-colors hover:bg-blue-50 hover:text-blue-600"
						href="tel:+971502335477"
					>
						<Phone className="h-4 w-4 text-blue-600" />
						<span>+971 50 233 5477</span>
					</a>
					<a
						className="flex items-center gap-2.5 rounded-xl px-3.5 py-2 font-semibold text-slate-800 text-sm transition-colors hover:bg-blue-50 hover:text-blue-600"
						href="tel:+971504247078"
					>
						<Phone className="h-4 w-4 text-blue-600" />
						<span>+971 50 424 7078</span>
					</a>
				</div>
			)}

			{/* WhatsApp Button */}
			<Link
				aria-label="WhatsApp Us"
				className="group flex items-center justify-end gap-3"
				href="https://wa.me/971502335477"
				onClick={() => {
					(window as any).dataLayer = (window as any).dataLayer || [];
					(window as any).dataLayer.push({
						event: "whatsapp_click",
						link_url: "https://wa.me/971502335477",
						link_location: "floating_button",
					});
				}}
				target="_blank"
			>
				<div className="flex h-14 w-14 items-center justify-center rounded-full bg-green-500 text-white shadow-xl transition duration-300 hover:shadow-2xl hover:shadow-green-900/50 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-green-600">
					<WhatsappIcon className="h-7 w-7" />
				</div>
			</Link>

			{/* Call Button */}
			<button
				aria-expanded={showNumbers}
				aria-label="Call Us"
				className="group flex cursor-pointer items-center justify-end gap-3"
				onClick={() => setShowNumbers((prev) => !prev)}
				type="button"
			>
				<div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-xl transition duration-300 hover:shadow-2xl hover:shadow-blue-900/50 group-hover:-translate-y-1 group-hover:scale-105 group-hover:bg-blue-700">
					{showNumbers ? (
						<X className="h-6 w-6" />
					) : (
						<Phone className="h-6 w-6" />
					)}
				</div>
			</button>
		</div>
	);
}
