import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AnalyticsPage from './pages/AnalyticsPage';
import './App.css'

function App() {
  return(
    <BrowserRouter>
      <div className="app">
        <Routes>
          <Route path='/' element={<HomePage/>}/>
          <Route path='/analytics/:shortCode' element={<AnalyticsPage/>}/>
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App
