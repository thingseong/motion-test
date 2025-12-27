
import './App.css'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Home from './pages/home'
import { useLayoutEffect } from 'react'
import { ListProvider } from './context/ListContext';

function App() {

  useLayoutEffect(() => {
    const log = (e:Event) => {
      // console.log(e);
      console.log(e.target.scrollTop);
    }
    window.addEventListener('scroll', log, true);

    return () => {
      window.removeEventListener('scroll', log, true);
    }
  },[]);

  return (
    <ListProvider>
    <BrowserRouter>
      <Routes> 
        <Route path={'/'} Component={Home}></Route>
      </Routes>
    </BrowserRouter>
    </ListProvider>
  )
}

export default App
