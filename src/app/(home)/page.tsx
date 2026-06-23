import {
	Contact,
	Hero,
	Process,
	Services,
	Testimonials,
	VideoHighlights,
} from "./components";
import { ServicesNew } from "./components/ServicesNew";

export default function Home() {
	return (
		<>
			<Hero />
			{/* <ServicesNew /> */}
			<Services />
			<VideoHighlights />
			<Process />
			<Testimonials />
			<Contact />
		</>
	);
}
