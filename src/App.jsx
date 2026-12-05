import { Route, Routes } from 'react-router-dom'
import Dashboard from './context/Dashboard.jsx'
import HocCalling from './hoc/HocCalling.jsx'
import ModalCall from './portal/ModalCall.jsx'
import Counter from './redux/Counter.jsx'
import Todo from './todo/Todo.jsx'
import Home from './context/Home.jsx'
import About from './context/About.jsx'
import Contact from './context/Contact.jsx'

function App() {  
  
    return( 
        
        <Routes>
            <Route path='/dashboard/' element={<Dashboard/>} >
                <Route path='home' element={<Home/>}/>
                <Route path='about' element={<About/>}/>
                <Route path='contact' element={<Contact/>}/>
            </Route>
        </Routes>
        )
}

export default App
