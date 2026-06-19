import Header from './components/Header/Header';
import Profile from './components/Profile/Profile';
import About from './components/About/About';
import Resume from './components/Resume/Resume';
import Contact from './components/Contact/Contact';
import Feedback from './components/Feedback/Feedback';
import Footer from './components/Footer/Footer';

const App = () => {
  return (
    <div className="container">
      <Header />
      <Profile />
      <About />
      <Resume />
      <Contact />
      <Feedback />
      <Footer />
    </div>
  );
};

export default App;
