import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { getOrCreateUUID } from './utils/uuid';


import './styles/index.css';

import LandingPage from './components/LandingPage';
import City from './components/City';
import Car from './components/Car';
import RepairInput from './components/RepairInput';
import Estimate from './components/Estimate';
import Summary from './components/Summary';
import EmailForm from './components/EmailForm';
import Shops from './components/Shops';


import { useEffect, useState } from 'react';

function App() {
  const [estimate, setEstimate] = useState(null); // user payload

  // Initialize Google Analytics with a unique user identifier
  useEffect(() => {
    const uuid = getOrCreateUUID();
  
    window.gtag('config', 'G-2YBRZP1PQC', {
      user_properties: {
        uuid: uuid
      }
    });
  }, []);

  return (
    <>
        <Router>
          <Routes>
            <Route path='/' element={<LandingPage/>}></Route>
            <Route path='/estimate/city' element={<City/>}></Route>
            <Route path='/estimate/car' element={<Car/>}></Route>
            <Route path='/estimate/repair' element={<RepairInput/>}></Route>
            <Route path='/estimate/confirmation' element={<Estimate setEstimate={setEstimate}/>}></Route>
            <Route path='/estimate/quote' element={<Summary estimate={estimate}/>}></Route>
            <Route path='/shops' element={<EmailForm/>}></Route>

            {/* <Route path='/shops-recommendation' element={<Shops/>}></Route> */}
          </Routes>
        </Router>

      
    
    </>
  )
}

export default App
