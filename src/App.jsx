
import './App.css'
import { Routes, Route } from 'react-router-dom'
import Diary from './pages/Diary'
import Edit from './pages/Edit'
import Home from './pages/Home'
import New from './pages/New'
import NotFound from './pages/NotFound'
import Header from './components/Header'
import Button from './components/Button'
function App() {

  return (
    <div>
      <Header 
       title="header"
       leftChild={<Button text="Left"/>}
       rightChild={<Button text="right"/>}
      />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/new' element={<New />} />
        <Route path='/edit/:id' element={<Edit />} />
        <Route path='/diary/:id' element={<Diary />} />
        <Route path='*' element={<NotFound />} />

      </Routes>
    </div>
  )
}

export default App
