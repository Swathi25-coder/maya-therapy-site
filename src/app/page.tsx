import Hero from "./components/Hero";
import Validation from "./components/Validation";
import Services from "./components/Services";
import Approach from "./components/Approach";
import About from "./components/About";
import Office from "./components/Office";
import CTA from "./components/CTA";

export default function Home() {
  return (
    <div className="bg-red-950">
      <Hero />
      <Validation />
      <Services />
      <Approach />
      <About />
      <Office />
      <CTA />
    </div>
  );
}
