import type React from "react";
import "./globals.css";
import localFont from "next/font/local";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";
import Providers from "@/providers";
import WhatsIcon from "@/components/ui/whatsicon";

const beingFont = localFont({
	src: [
		{
			path: "../../public/fonts/bein2017/Regular.ttf",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../public/fonts/bein2017/SemiBold.ttf",
			weight: "600",
			style: "normal",
		},
		{
			path: "../../public/fonts/bein2017/Bold.ttf",
			weight: "700",
			style: "normal",
		},
	],
	variable: "--font-being",
});

const montserratFont = localFont({
	src: [
		{
			path: "../../public/fonts/montserrat/ExtraLight.ttf",
			weight: "200",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat/Light.ttf",
			weight: "300",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat/Regular.ttf",
			weight: "400",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat/Medium.ttf",
			weight: "500",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat/SemiBold.ttf",
			weight: "600",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat/Bold.ttf",
			weight: "700",
			style: "normal",
		},
		{
			path: "../../public/fonts/montserrat/ExtraBold.ttf",
			weight: "800",
			style: "normal",
		},
	],
	variable: "--font-montserrat",
});

export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	return (
		<html lang="ar" dir="rtl" className={`${montserratFont.className}`}>
			<head>
				<meta charSet="UTF-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1.0" />
				<title>EventLive - نوثق لحظتك ونوصلها بصوت وصورة</title>
				<meta
					name="description"
					content="تصوير فوتوغرافي وفيديو وبث مباشر احترافي للمهرجانات، المؤتمرات، الفعاليات الوطنية في الرياض وجميع مناطق المملكة العربية السعودية"
				/>
			</head>
			<body className="antialiased min-h-screen bg-white">
				<Providers>
					<Navbar />
					{children}
					<Footer />
					<WhatsIcon/>
				</Providers>
			</body>
		</html>
	);
}
