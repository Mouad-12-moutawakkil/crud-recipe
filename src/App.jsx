import { Routes , Route } from 'react-router-dom'
import './App.css'
import Footer from './Components/Footer'
import Header from './Components/Header'
import Home from './pages/Home'
import Contact from './pages/Contact'
import Detail from './pages/Detail'
import Recette from './pages/Recette'
import Create from './pages/Create'
import Read from './pages/Read'
import Update from './pages/Update'
import Admin from './pages/Admin'

function App() {

  return (
    <>
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/recette" element={<Recette />} />
        <Route path="/detail/:id" element={<Detail />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/create" element={<Create />} />
        <Route path="/read/:id" element={<Read />} />
        <Route path="/update/:id" element={<Update />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
