
import './App.css';
import Header from './components/header';
import Hero from './components/hero';
import RoundText from './components/roundstext';
import Benefits from './components/benefits';
import Services from './components/services';
import Reviews from './components/reviews';
import Footer from './components/footer';
function App() {
  return (
    <div className="App">
    <Header />
    <Hero />
    <Benefits />
    <Services />
    <Reviews />
    <Footer />
    </div>
  );
}

export default App;
