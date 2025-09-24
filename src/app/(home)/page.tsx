import {
	Contact,
	Hero,
	Process,
	Testimonials,
	VideoHighlights,
} from "./components";
import { ServicesNew } from "./components/ServicesNew";

export default function Home() {
	return (
		<>
			<Hero />
			<ServicesNew />
			<Process />
			<VideoHighlights />
			<Testimonials />
			<Contact />
		</>
	);
}
