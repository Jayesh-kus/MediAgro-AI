import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { LandingPage } from './pages/LandingPage';
import { DetectionPage } from './pages/DetectionPage';
import { ResultPage } from './pages/ResultPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { useApp } from './contexts/AppContext';
import { useTheme } from './contexts/ThemeContext';
import { ThemeTransition } from './components/ThemeTransition';

function App() {
  const { currentPage } = useApp();
  const { isAnimating, triggerPosition } = useTheme();

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <LandingPage />;
      case 'detect':
        return <DetectionPage />;
      case 'result':
        return <ResultPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-200">
      <Navbar />
      <main>{renderPage()}</main>
      <Footer />
      <ThemeTransition isAnimating={isAnimating} triggerPosition={triggerPosition} />
    </div>
  );
}

export default App;
