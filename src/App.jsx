import SignUp from './Signup';
import Login from './Login';
import Home from './Home';
import { BrowserRouter ,Routes ,Route } from 'react-router-dom';

function App(){
  
  return(
    
    <BrowserRouter>
    <Routes>
     <Route path='/' element={<SignUp/>}/>
     <Route path='/Login' element={<Login/>}/>
     <Route path='/Home' element={< Home/>}/>

    </Routes>
    
    
    </BrowserRouter>
  )
}
export default App;