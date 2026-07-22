import About from "../commponents/About";
import Blogs from "../commponents/Blogs";
import Feature from "../commponents/Feature";
import Hero from "../commponents/Hero";
import Integration from "../commponents/Integration";
import Testimonial from "../commponents/Testimonial";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Feature />
      <Integration />
      <Testimonial />
      <Blogs />
    </>
  );
}
