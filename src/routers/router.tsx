import { createBrowserRouter } from "react-router-dom";
import ProductDetail from "../components/ProductDetail";
import Student from "../components/Student";
import StudentDetail from "../components/StudentDetail";
import Login from "../components/Login";
import PrivateRouter from "../components/PrivateRoute";

const router = createBrowserRouter([
  { path: "/product/:id", element: <ProductDetail /> },
  { path: "/student/:name", element: <Student /> },
  { path: "/studentDetail", element: <StudentDetail /> },
  { path: "/login", element: <Login /> },
  { path: "/account", element: <PrivateRouter /> },
]);

export default router;
