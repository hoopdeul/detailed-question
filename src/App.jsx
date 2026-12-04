import { Navigate, Route, Routes } from "react-router"
import { Footer } from "./components/Footer/Footer"
import Header from "./components/Header/Header"
import Main from "./components/Main/Main"

function App() {
  return (
  <>
    <Header />

    <main className="container">
      <Routes>
        <Route
          path='/questions'
          element={<Main />}
        />

        <Route 
          path="*"
          element={<Navigate to='/questions' replace />}
        />
      </Routes>
    </main>
    
    <Footer />
  </>
  )
}

export default App
