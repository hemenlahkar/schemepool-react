import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SchemeCard from "./components/SchemeCard";
import { Link } from "react-scroll";

function App() {
  const [schemes, setSchemes] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/api/schemes")
      .then((data) => data.json())
      .then((data) => {
        setSchemes(data);
      });
  }, []);

  return (
    <div className="h-vh flex flex-col items-center">
      <Navbar />
      <main className="min-h-dvh flex flex-col justify-center bg-[url('/background.png')] bg-contain bg-no-repeat">
        <div className="min-h-dvh flex flex-col gap-20 justify-center items-center">
          <h1 className="text-8xl">Namaste and Welcome</h1>
          <Link to="schemes" smooth={true} className="font-bold p-3 px-5 text-white text-2xl bg-blue-500 rounded-4xl cursor-pointer">See Schemes</Link>
        </div>
        <div id="schemes" className="w-full flex flex-col justify-center items-center">
          {schemes.map((scheme, index) => (
            <SchemeCard scheme={scheme} id={index} />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
