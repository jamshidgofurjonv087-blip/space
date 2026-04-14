import './App.css'
import About from './components/about/about'
import Adam from './components/adam/adam'
import Finish from './components/finish/finish'
import Iso from './components/iso/iso'
import Lessons from './components/lessons/lessons'
import Navbar  from './components/navbar/navbar'
import Port from './components/port/port'
import Servic from './components/servic/servic'
import Stay from './components/stay/stay'
import Us from './components/us/us'
  
function App() {
 return (
  <>
    <Navbar />
    <Lessons />
   <About/>
    <Servic/>
     <Port/>
     <Stay/>
     <Adam/>
     <Us/>
     <Iso/>
     <Finish/>
  </>
)
}

export default App