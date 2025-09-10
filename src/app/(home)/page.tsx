import {
  Contact,
  Footer,
  Hero,
  Navbar,
  Portfolio,
  Process,
  Services,
  Testimonials,
  VideoHighlights,
} from "./components";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <Services />
      {/* <Portfolio /> */}
      <Process />
      <VideoHighlights />
      <Testimonials />
      <Contact />
      <Footer />
    </div>
  );
}
