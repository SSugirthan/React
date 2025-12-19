import './App.css'
import {BrowserRouter,Route,Routes} from 'react-router-dom'
import Header from './components/Header'
import About from './pages/About'
import Home from './pages/Home'
import Signup from './pages/Signup'
import Product from './pages/Product'

function App() {

  return (
   <>
     <BrowserRouter>  
      <Header/>
      <Routes>
        <Route path='/' element={<Home/>} />
        <Route path='/About' element={<About/>} />
        
        <Route path='/Signup' element={<Signup/>} />
        
        <Route path='/Pro' element={<Product/>} />
      </Routes>
     </BrowserRouter>

   </>
  )
}

export default App