import {
  About,
  Contact,
  Experience,
  FeaturedProjects,
  Hero,
  Layout,
  Skills,
} from '@/containers';

const Home = () => {
  return (
    <Layout>
      <Hero />
      <About />
      <Skills />
      <Experience />
      <FeaturedProjects />
      <Contact />
    </Layout>
  );
};

export default Home;
