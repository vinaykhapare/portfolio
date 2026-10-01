'use client';

import Loader from '@/components/ui/Loader';
import {
  About,
  Contact,
  Experience,
  FeaturedProjects,
  Hero,
  Layout,
  Skills,
} from '@/containers';

import { useState } from 'react';

const Home = () => {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {loading && <Loader onComplete={() => setLoading(false)} />}
      <Layout>
        <Hero />
        <About />
        <Skills />
        <Experience />
        <FeaturedProjects />
        <Contact />
      </Layout>
    </>
  );
};

export default Home;