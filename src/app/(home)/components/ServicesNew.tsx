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
					src="/assets/international-book-fair-with-visitors-and-displays.jpg"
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
					src="/assets/traditional-saudi-cultural-festival-with-performer.jpg"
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
					src="/assets/qiddiya-project-opening-ceremony-with-fireworks.jpg"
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
					src="/assets/corporate-event-opening-ceremony-with-executives-a.jpg"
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
					src="/assets/professional-business-conference-with-speakers-and.jpg"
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
					src="/assets/professional-business-conference-with-speakers-and.jpg"
					className="h-full w-full object-cover"
					alt="Corporate"
				/>
			),
		},
		{
			title: t("realestate.title"),
			description: t("realestate.description"),
			content: (
				<Image
					fill
					src="/assets/modern-luxury-residential-development-aerial-photo.jpg"
					className="h-full w-full object-cover"
					alt="Real Estate"
				/>
			),
		},
		{
			title: t("advertising.title"),
			description: t("advertising.description"),
			content: (
				<Image
					fill
					src="/assets/professional-book-fair-photography-with-visitors-a.jpg"
					className="h-full w-full object-cover"
					alt="Advertising"
				/>
			),
		},
		{
			title: t("location.title"),
			description: t("location.description"),
			content: (
				<Image
					fill
					src="/assets/shopping-festival-with-colorful-decorations-and-cr.jpg"
					className="h-full w-full object-cover"
					alt="Location"
				/>
			),
		},
		{
			title: t("photography.title"),
			description: t("photography.description"),
			content: (
				<Image
					fill
					src="/assets/professional-event-photography-setup-with-cameras-.jpg"
					className="h-full w-full object-cover"
					alt="Photography"
				/>
			),
		},
		{
			title: t("videography.title"),
			description: t("videography.description"),
			content: (
				<Image
					fill
					src="/assets/professional-event-photography-setup-with-cameras-.jpg"
					className="h-full w-full object-cover"
					alt="Videography"
				/>
			),
		},
		{
			title: t("livestream.title"),
			description: t("livestream.description"),
			content: (
				<Image
					fill
					src="/assets/professional-event-photography-setup-with-cameras-.jpg"
					className="h-full w-full object-cover"
					alt="Livestream"
				/>
			),
		},
	];
	return (
		<div className="w-full">
			<StickyScroll content={content} />
		</div>
	);
}
