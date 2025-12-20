import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css/animate.min.css";
import "./custom.css";
import "./responsive.css";
import Router from './router/NavRouter';
import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';
import { useLocation } from "react-router-dom";

function App() {
  const location = useLocation();
  
  useEffect(() => {
    if (typeof window !== "undefined") {
      const existingSource = sessionStorage.getItem("source_url");
      if (!existingSource) {
        const landingUrl = window.location.href;
        sessionStorage.setItem("source_url", landingUrl);
      }
    }
  }, []);


  const NormalizeTrailingSlash = () => {
  useEffect(() => {
      if (location.pathname !== '/' && location.pathname.endsWith('/')) {
        window.history.replaceState(
          null,
          '',
          location.pathname.slice(0, -1) + location.search + location.hash
        );
      }
    }, []);

    return null;
  };

  return (
    <div className="App">
      <NormalizeTrailingSlash/>
      <Router />
      <ToastContainer/>
    </div>
  );
}

export default App;
