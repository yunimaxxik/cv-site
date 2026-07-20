import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { Profile } from './features/Profile/Profile';
import { About } from './features/About/About';
import { Projects } from './features/Projects/Projects';
import { Resume } from './features/Resume/Resume';
import { Feedback } from './features/Feedback/Feedback';
import { Contact } from './features/Contact/Contact';

export function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <Profile />
        <About />
        <Projects />
        <Resume />
        <Feedback />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
