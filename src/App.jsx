import "./App.css"
<App></App>
  import { BrowserRouter, Routes } from "react-router";
  import "./App.css";

import { Route } from "react-router";
import Layout from "./components/layout/Layout";
import Main from "./pages/Main";
import About from "./pages/About";
import Contact from "./pages/Contact";

  function App() {
    return (
    <BrowserRouter>
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Main />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Route>
    </Routes>
    </BrowserRouter>
    );
  }

  export default App;
    



