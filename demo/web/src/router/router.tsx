import { createBrowserRouter } from "react-router";
import Login from "../pages/Login";
import Main from "../pages/Main";
import Chamados from "../pages/Chamados";
import Chamado from "../pages/Chamado";
import PrivateRoutes from "../pages/PrivateRoutes";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Login />,
  },
  {
    path: "/private",
    element: <PrivateRoutes />,
    children: [
      {
        path: "main",
        element: <Main />,
      },
      {
        path: "chamados",
        element: <Chamados />,
      },
      {
        path: "chamados/:id",
        element: <Chamado />,
      },
    ],
  },
]);

export default router;
