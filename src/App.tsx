import { Routes, Route } from "react-router-dom"
import Home from "./pages/unprotected/home/Home"
import Contact from "./pages/unprotected/contact/Contact"
import Programs from "./pages/unprotected/programs/Programs"
import Placements from "./pages/unprotected/placements/Placements"
import CourseDetail from "./pages/unprotected/programs/CourseDetail"
import ScrollToTop from "./components/ScrollToTop"

function App() {
  return (
    <main>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/programs" element={<Programs/>} />
        <Route path="/programs/:courseId" element={<CourseDetail/>} />
        <Route path="/placements" element={<Placements/>} />
        <Route path="/contact" element={<Contact/>} />
        <Route path="/course" element={<div>Course Page Content</div>} />
        <Route path="/about" element={<div>About Page Content</div>} />
        <Route path="/blog" element={<div>Blog Page Content</div>} />
      </Routes>
    </main>
  )
}

export default App