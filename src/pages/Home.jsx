import { useEffect } from 'react';
import Hero from '../sections/Hero.jsx';
import Work from '../sections/Work.jsx';
import Principles from '../sections/Principles.jsx';
import Experience from '../sections/Experience.jsx';
import Toolkit from '../sections/Toolkit.jsx';
import About from '../sections/About.jsx';
import Contact from '../sections/Contact.jsx';

const Home = () => {
  useEffect(() => {
    document.title = 'S Balaji Rao · Software Engineer';
  }, []);
  return (
    <>
      <Hero />
      <Work />
      <Principles />
      <Experience />
      <Toolkit />
      <About />
      <Contact />
    </>
  );
};

export default Home;
