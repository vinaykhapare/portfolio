'use client';

import { useState } from 'react';
import {
  About,
  Contact,
  Experience,
  FeaturedProjects,
  Hero,
  Layout,
  Skills,
} from '@/containers';

import Loader from '@/components/ui/Loader';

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