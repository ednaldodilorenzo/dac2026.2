import { useParams } from "react-router";

export default function Chamado() {
  const { id } = useParams();

  return (
    <>
      <div>
        <h1>Chamado</h1>
      </div>
      <span>ID: {id}</span>
      <span>Título: Teste</span>
      <span>Descrição: Esta é uma descrição de exemplo para o chamado.</span>
    </>
  );
}
