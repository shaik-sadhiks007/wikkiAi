import { Routes, Route } from "react-router-dom"
import Home from "./pages/unprotected/home/Home"

function App() {
  return (
    <main>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/course" element={<div>Course Page Content</div>} />
        <Route path="/about" element={<div>About Page Content</div>} />
        <Route path="/blog" element={<div>Blog Page Content</div>} />
        <Route path="/contact" element={<div>Contact us at <a href="mailto:support@wikkiai.com" className="text-blue-600 underline">support@wikkiai.com</a></div>} />
      </Routes>
    </main>
  )
}

export default App