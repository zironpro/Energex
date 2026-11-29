"use client";

import { useEffect, useState } from "react";

// Automatic Season Gate: Active late Nov to Dec 5
function useIsNationalDaySeason() {
	const [isSeason, setIsSeason] = useState(false);

	useEffect(() => {
		const now = new Date();
		const month = now.getMonth(); // 10 is Nov, 11 is Dec
		const day = now.getDate();
		setIsSeason((month === 10 && day >= 25) || (month === 11 && day <= 5));
	}, []);

	return isSeason;
}

function UaeFlag() {
	return (
		<span
			aria-hidden="true"
			className="flex h-3.5 w-5 shrink-0 overflow-hidden rounded-[2px] shadow-sm ring-1 ring-slate-300"
			dir="ltr"
		>
			<span className="h-full w-[25%] bg-[#e01e2b]" />
			<span className="flex h-full flex-1 flex-col">
				<span className="w-full flex-1 bg-[#00732f]" />
				<span className="w-full flex-1 bg-[#ffffff]" />
				<span className="w-full flex-1 bg-[#111111]" />
			</span>
		</span>
	);
}

/** Message bar shown at the top of the navbar. */
export function NationalDayBanner() {
	const isSeason = useIsNationalDaySeason();

	if (!isSeason) return null;

	return (
		<div className="relative z-50 w-full overflow-hidden bg-white text-slate-800 shadow-sm">
			<div className="container mx-auto flex items-center justify-center gap-2.5 px-4 py-2 sm:px-6">
				<UaeFlag />
				<p className="text-center font-medium text-xs sm:text-sm">
					Happy Eid Al Etihad · Celebrating 55 years of the UAE
				</p>
			</div>
		</div>
	);
}

/** UAE flag colour strip. Place it at the very bottom of the navbar. */
export function NationalDayStrip() {
	const isSeason = useIsNationalDaySeason();

	if (!isSeason) return null;

	return (
		// dir="ltr" keeps the colour order the same in RTL (Arabic)
		<div aria-hidden="true" className="flex h-1.5 w-full" dir="ltr">
			<div className="h-full w-1/4 bg-[#e01e2b]" /> {/* Red */}
			<div className="h-full w-1/4 bg-[#00732f]" /> {/* Green */}
			<div className="h-full w-1/4 bg-[#ffffff]" /> {/* White */}
			<div className="h-full w-1/4 bg-[#111111]" /> {/* Black */}
		</div>
	);
}
