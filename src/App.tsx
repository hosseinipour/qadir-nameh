import React from "react";
import { ScholarlyEditorial } from "./pages/ScholarlyEditorial";

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen text-[#2b3a30] select-text">
      <main className="flex-grow">
        <ScholarlyEditorial />
      </main>
    </div>
  );
};

export default App;
