import { useState } from "react";
import "./App.css";
import Layout from "./components/Layout";
import {Input} from "./components/ui/Input";

export default function App() {
  const [contador, setContador] = useState(1);
  console.log("Renderizando o componente App");

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100">
      <h1 className="text-4xl font-bold text-blue-600 underline">
        Tailwind is working!
      </h1>
      <Input />
      <button onClick={() => setContador(contador + 1)}>
        Contador {contador}
      </button>
      <Layout />
    </div>
  );
}
