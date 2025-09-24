"use client";

import { useEffect, useState } from "react";
import {
	PortfolioFilters,
	PortfolioGrid,
	PortfolioHeader,
	PortfolioLoading,
	PortfolioModal,
} from "./components";
import { categoryKeys } from "./data";
import type { PortfolioItem, SortBy, ViewMode } from "./types";
import { usePortfolioItems } from "./utils";

export default function Portfolio() {
	const translatedItems = usePortfolioItems();

	const [selectedCategory, setSelectedCategory] = useState("all");
	const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
	const [viewMode, setViewMode] = useState<ViewMode>("grid");
	const [searchTerm, setSearchTerm] = useState("");
	const [sortBy, setSortBy] = useState<SortBy>("newest");
	const [isLoading, setIsLoading] = useState(true);

	useEffect(() => {
		// Simulate loading
		setTimeout(() => setIsLoading(false), 1000);
	}, []);

	const filteredItems = translatedItems
		.filter(
			(item) =>
				selectedCategory === "all" || item.category === selectedCategory,
		)
		.filter(
			(item) =>
				item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
				item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
				item.tags.some((tag) =>
					tag.toLowerCase().includes(searchTerm.toLowerCase()),
				),
		)
		.sort((a, b) => {
			if (sortBy === "newest") return b.id - a.id;
			if (sortBy === "oldest") return a.id - b.id;
			if (sortBy === "title") return a.title.localeCompare(b.title);
			return 0;
		});

	if (isLoading) {
		return <PortfolioLoading />;
	}

	return (
		<div className="min-h-screen bg-gradient-to-br from-neutralBg to-white">
			<PortfolioHeader />

			<PortfolioFilters
				categories={categoryKeys}
				selectedCategory={selectedCategory}
				setSelectedCategory={setSelectedCategory}
				searchTerm={searchTerm}
				setSearchTerm={setSearchTerm}
				sortBy={sortBy}
				setSortBy={setSortBy}
				viewMode={viewMode}
				setViewMode={setViewMode}
			/>

			<PortfolioGrid
				items={filteredItems}
				viewMode={viewMode}
				onItemClick={setSelectedItem}
			/>

			<PortfolioModal
				item={selectedItem}
				onClose={() => setSelectedItem(null)}
			/>
		</div>
	);
}
