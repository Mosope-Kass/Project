import react from 'react';
import { BrowserRouter as Router, Route, Routes, Link } from 'react-dom';
import About from './components/About';
import Contact from './components/Contact';
import ProductService from './components/Productservice';
import Banner from './components/Banner';

function App() {
  return (
    <div>
      <Banner></Banner>
      <About></About>
      <ProductService></ProductService>
      <Contact></Contact>
    </div>
  );
}

export default App;