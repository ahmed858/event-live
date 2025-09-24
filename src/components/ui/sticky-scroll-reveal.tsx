"use client";
import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useRef, useState } from "react";
// import { useMotionValueEvent, useScroll } from "motion/react";
// import { motion } from "motion/react";
import { cn } from "@/lib/utils";

type ContentItem = {
	title: string;
	description: string;
	content?: React.ReactNode;
};

export const StickyScroll = ({
	content,
	contentClassName,
}: {
	content: ContentItem[];
	contentClassName?: string;
}) => {
	const [activeCard, setActiveCard] = useState(0);
	const ref = useRef<HTMLDivElement | null>(null);
	const { scrollYProgress } = useScroll({
		container: ref,
		offset: ["start start", "end start"],
	});
	const cardLength = content.length;

	useMotionValueEvent(scrollYProgress, "change", (latest) => {
		const cardsBreakpoints = content.map((_, index) => index / cardLength);
		const closestBreakpointIndex = cardsBreakpoints.reduce(
			(acc, breakpoint, index) => {
				const distance = Math.abs(latest - breakpoint);
				if (distance < Math.abs(latest - cardsBreakpoints[acc])) {
					return index;
				}
				return acc;
			},
			0,
		);
		setActiveCard(closestBreakpointIndex);
	});

	const backgroundColors = [
		"#0f172a", // slate-900
		"#000000", // black
		"#171717", // neutral-900
	];
	// const linearGradients = [
	// 	"linear-gradient(to bottom right, #06b6d4, #10b981)", // cyan-500 to emerald-500
	// 	"linear-gradient(to bottom right, #ec4899, #6366f1)", // pink-500 to indigo-500
	// 	"linear-gradient(to bottom right, #f97316, #eab308)", // orange-500 to yellow-500
	// ];

	// const [backgroundGradient, setBackgroundGradient] = useState(
	// 	// linearGradients[0],
	// );

	// useEffect(() => {
	// 	setBackgroundGradient(linearGradients[activeCard % linearGradients.length]);
	// }, [activeCard]);

	return (
		<motion.div
			animate={{
				backgroundColor: backgroundColors[activeCard % backgroundColors.length],
			}}
		>
			<div className="relative container mx-auto flex justify-center gap-6 p-4 sm:p-6 h-[80vh] lg:gap-10 lg:p-10">
				<div
					className="relative flex-1 px-2 sm:px-4 overflow-auto scrollbar-hidden"
					ref={ref}
				>
					<div>
						{content.map((item, index) => (
							<div
								key={item.title}
								className="pt-[10vh] h-[70vh] flex flex-col"
							>
								<div className="flex-1">
									<motion.h2
										initial={{
											opacity: 0,
										}}
										animate={{
											opacity: activeCard === index ? 1 : 0.3,
										}}
										className="text-2xl font-bold text-slate-100"
									>
										{item.title}
									</motion.h2>
									<motion.p
										initial={{
											opacity: 0,
										}}
										animate={{
											opacity: activeCard === index ? 1 : 0.3,
										}}
										className="mt-4 max-w-prose text-base text-slate-300 sm:mt-6"
									>
										{item.description}
									</motion.p>
								</div>
								<div
									className={cn(
										"relative flex-1 rounded-md bg-white ring-1 ring-white/10 shadow-md sm:hidden inline",
										contentClassName,
									)}
								>
									{content[index].content ?? null}
								</div>
							</div>
						))}
					</div>
				</div>
				<div
					// style={{ background: backgroundGradient }}
					className={cn(
						"sticky top-0 w-full h-full flex-1 max-w-[640px] overflow-hidden rounded-md bg-white ring-1 ring-white/10 shadow-md hidden sm:block",
						contentClassName,
					)}
				>
					{content[activeCard].content ?? null}
				</div>
			</div>
		</motion.div>
	);
};
