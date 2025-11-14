import './App.css';
import "bootstrap/dist/css/bootstrap.min.css";
import "animate.css/animate.min.css";
import "./custom.css";
import "./responsive.css";
import Router from './router/NavRouter';
import { ToastContainer } from 'react-toastify';
import { useEffect } from 'react';

function App() {
  
  useEffect(() => {
    if (!sessionStorage.getItem("first_landing_url")) {
      sessionStorage.setItem("first_landing_url", window.location.href);
    }
  }, []);

  return (
    <div className="App">
      <ToastContainer/>
      <Router />
    </div>
  );
}

export default App;
