import './App.css';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import ProjectsPreview from './components/ProjectsPreview';

function App() {
  return (
    <div className="App">
      <Header />
      <Home />
      <ProjectsPreview />
      <Footer />
    </div>
  );
}

export default App;
