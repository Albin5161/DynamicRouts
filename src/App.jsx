import { BrowserRouter, Routes, Route } from "react-router"
import DynamicContent from "./assets/Components/DynamicContent"
import Error from "./assets/Components/Error"
import ImageDetails from "./assets/Components/ImageDetails"

function App() {


  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/dynamic" element={<DynamicContent/>} />
          <Route path='/dynamic/:albin_id' element={<ImageDetails />}> </Route>
          <Route path='/*' element={<Error/>}> </Route>

        </Routes>
      </BrowserRouter>

    </>
  )
}

export default App
