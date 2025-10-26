
import HomeLayout from "../Layout/HomeLayout";
import Home from "../Pages/Home";
import Plants from "../Pages/Plants";
// import MyProfile from "../Pages/MyProfile";
import Login from "../Pages/Login";
import Register from "../Pages/Register";
import AuthLayout from "../Layout/AuthLayout";
import PlantDetails from "../Pages/PlantDetails";
import { createBrowserRouter } from "react-router-dom";
import PrivateRoute from "../Provider/PrivateRoute";
import Loading from "../Pages/Loading";
import BookNow from "../Pages/BookNow";
import MyProfilePage from "../Pages/MyProfilePage";



const router = createBrowserRouter([
    {
        path: '/',
        element: <HomeLayout></HomeLayout>,
        children: [
            {
                index: true,
                element: <Home></Home>,
                loader: () => fetch('/plants.json'),
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: "/plants",
                element: <Plants></Plants>,
                loader: () => fetch('/plants.json'),
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: "/plantDetails/:id",
                element: <PrivateRoute>
                    <PlantDetails></PlantDetails>
                </PrivateRoute>,
                loader: () => fetch('/plants.json'),
                hydrateFallbackElement: <Loading></Loading>,
            },
            {
                path: "/bookNow",
                element: <BookNow></BookNow>,
                hydrateFallbackElement: <Loading></Loading>
            },
            {
                path: "/myProfilePage",
                element: <MyProfilePage></MyProfilePage>
            },
        ]
    },

    {
        path: "/auth",
        element: <AuthLayout></AuthLayout>,
        children: [
            {
                path: "/auth/login",
                element: <Login></Login>
            },
            {
                path: "/auth/register",
                element: <Register></Register>
            }
        ]
    },


]);

export default router