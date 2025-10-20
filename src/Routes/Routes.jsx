
import { createBrowserRouter } from "react-router";
import HomeLayout from "../Layout/HomeLayout/HomeLayout";
import { Leftaside } from "../Components/homeLayout/Leftaside";
import { RightAside } from "../Components/homeLayout/RightAside";
import { Home } from "../Pages/Home";
import { Categories } from "../Pages/Categories";




const router = createBrowserRouter([
  {
    path: "/",
    Component:HomeLayout,  // layout ব্যবহার

    children: [
      {
        path:'/',
        element: <Home></Home>
      },
      {
        path:'/categories/:id',
        element: <Categories></Categories>,
        loader: () => fetch ("/news.json")
      },
    
    ]
  },

  {
    path: '/auth',
    element: <h2>authentic layout</h2>
  },

  {
    path: '/news',
    element: <h2>news layout</h2>
  },

  {
    path: '/*',
    element:<h2>error 404</h2>
  }
    


]);

export default router;
