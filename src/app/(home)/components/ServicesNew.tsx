"use client";

import Image from "next/image";
import { StickyScroll } from "@/components/ui/sticky-scroll-reveal";
import { useTranslation } from "@/hooks/useTranslation";

export function ServicesNew() {
	const { t } = useTranslation("services");
	const content = [
		{
			title: t("exhibitions.title"),
			description: t("exhibitions.description"),
			content: (
				<Image
					fill
					src="/assets/DSC_3708.jpg"
					className="h-full w-full object-cover"
					alt="Exhibitions"
				/>
			),
		},
		{
			title: t("festivals.title"),
			description: t("festivals.description"),
			content: (
				<Image
					fill
					src="/assets/IMG_1042.jpg"
					className="h-full w-full object-cover"
					alt="Festivals"
				/>
			),
		},
		{
			title: t("national.title"),
			description: t("national.description"),
			content: (
				<Image
					fill
					src="/assets/تاسيس.png"
					className="h-full w-full object-cover"
					alt="National Events"
				/>
			),
		},
		{
			title: t("openings.title"),
			description: t("openings.description"),
			content: (
				<Image
					fill
					src="/assets/افتتحيات.png"
					className="h-full w-full object-cover"
					alt="Openings"
				/>
			),
		},
		{
			title: t("conferences.title"),
			description: t("conferences.description"),
			content: (
				<Image
					fill
					src="/assets/DSC_9411.jpg"
					className="h-full w-full object-cover"
					alt="Conferences"
				/>
			),
		},
		{
			title: t("corporate.title"),
			description: t("corporate.description"),
			content: (
				<Image
					fill
					src="/assets/شركات.png"
					className="h-full w-full object-cover"
					alt="Corporate"
				/>
			),
		},
		{
			title: t("advertising.title"),
			description: t("advertising.description"),
			content: (
				<Image
					fill
					src="/assets/إعلانات.png"
					className="h-full w-full object-cover"
					alt="Advertising"
				/>
			),
		}
		
		 
	];
	return (
		<div className="w-full">
			<StickyScroll content={content} />
		</div>
	);
}
