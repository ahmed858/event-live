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
    <>
      <Hero />
      <Services />
      {/* <Portfolio /> */}
      <Process />
      <VideoHighlights />
      <Testimonials />
      <Contact />
    </>
  );
}
