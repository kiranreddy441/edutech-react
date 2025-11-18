import { Routes, Route } from "react-router-dom";
import './App.css'
import Layout from "./components/Layout";
import Home from "./components/Home";
import Companies from "./components/Companies";
// import JobDetails from "./components/JobDetails";
import NotFound from "./components/NotFound";
import About from "./components/About";
function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <Layout>
            <Home />
          </Layout>
        }
      />

      <Route
        path="/companies"
        element={
          <Layout>
            <Companies />
          </Layout>
        }
      />
       <Route
        path="/about"
        element={
          <Layout>
            <About />
          </Layout>
        }
      />

    

      <Route
        path="*"
        element={
          <Layout>
            <NotFound />
          </Layout>
        }
      />
    </Routes>
  );
}

export default App;
