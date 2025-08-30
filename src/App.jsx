import { Route, Routes } from "react-router-dom";
import "./App.scss";
import Header from "./Components/Header/Header";
import Main from "./Components/Main/Main";
import Admin from "./Components/Admin/Admin";
import Products from "./Components/Products/Products";
import Basket from "./Components/basket/Basket";
import MyProducts from "./Components/myProducts/MyProducts";

function App() {
  const routers = [
    { id: 1, path: "/", element: <Main /> },
    { id: 2, path: "/Admin", element: <Admin /> },
    { id: 3, path: "/Products", element: <Products /> },
    { id: 4, path: "/cart", element: <Basket /> },
    { id: 5, path: "/myOders", element: <MyProducts /> },
  ];
  return (
    <div className="App">
      <Header />
      <Routes>
        {routers.map((router) => (
          <Route key={router.id} path={router.path} element={router.element} />
        ))}
      </Routes>
    </div>
  );
}

export default App;
