import Button from '@mui/material/Button';
import { FaHome } from "react-icons/fa";
import Header from './Components/Header'
import Footer from './Components/Footer'
import Resumegenerator from './Pages/Resumegenerator'
import Landingpage from './Pages/Landingpage'
import Forms from './Pages/Forms'
import History from './Pages/History'
import Pnf from './Pages/Pnf'
import './App.css'
import { Route, Routes } from 'react-router-dom';

function App() {


  return (
    <>
      <Header/>
      <Routes>
        <Route path='' element={<Landingpage/>}/>
        <Route path='/resumegenerator' element={<Resumegenerator/>}/>
        <Route path='/form' element={<Forms/>}/>
        <Route path='/history' element={<History/>}/>
        <Route path='/*' element={<Pnf/>}/>
      </Routes>
      <Footer/>
    </>
  )
}

export default App
