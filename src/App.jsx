import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar";
import Landing from "./pages/Landing/Landing";
import NotFound from "./pages/NotFound/NotFound";

function App() {
  return (
    <>
      <Navbar user={null} />

      <Routes>
        <Route path="/" element={<Landing />} />

        {/* any url that is not listed above */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
}

export default App;
