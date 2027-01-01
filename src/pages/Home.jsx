import Layout from '../components/Layout.jsx';
import About from '../sections/About.jsx';
import Automation from '../sections/Automation.jsx';
import Experience from '../sections/Experience.jsx';
import Hero from '../sections/Hero.jsx';
import Numbers from '../sections/Numbers.jsx';
import Skills from '../sections/Skills.jsx';
import Work from '../sections/Work.jsx';

export default function Home() {
  return (
    <Layout home>
      <Hero />
      <Numbers />
      <About />
      <Work />
      <Skills />
      <Automation />
      <Experience />
    </Layout>
  );
}
