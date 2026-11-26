import { Link } from "react-router";

export default function Chamados() {
  const chamados = [
    { id: 1, title: "Chamado 1", description: "Descrição do chamado 1" },
    { id: 2, title: "Chamado 2", description: "Descrição do chamado 2" },
    { id: 3, title: "Chamado 3", description: "Descrição do chamado 3" },
  ];

  return (
    <>
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <h1 className="text-4xl font-bold underline">Chamados Page</h1>
      </div>
      <div>
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                ID
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Title
              </th>
              <th
                scope="col"
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
              >
                Description
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {chamados.map((chamado) => (
              <tr key={chamado.id}>
                <td className="px-6 py-4 whitespace-nowrap"><Link to={`/private/chamados/${chamado.id}`}>{chamado.id}</Link></td>
                <td className="px-6 py-4 whitespace-nowrap">{chamado.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">{chamado.description}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
