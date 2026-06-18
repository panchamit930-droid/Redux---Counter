import {Routes,Route} from 'react-router-dom'
import Counter from "./components/Counter"
import Display from "./components/Display"

function App() {
  

  return (
    <>
    <Routes>
      <Route path='/' element={<Counter/>}/>
      <Route path='/display' element={<Display/>}/>
    </Routes>
    </>
  )
}

export default App
