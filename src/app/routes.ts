import { createBrowserRouter } from "react-router";
import Layout from "./layout";
import Home from "./pages/home";
import ShopPage from "./pages/shop";
import ProductDetailPage from "./pages/product-detail";
import ServicesPage from "./pages/services";
import ServiceDetailPage from "./pages/service-detail";
import BookingPage from "./pages/booking";
import DashboardPage from "./pages/dashboard";
import CheckoutPage from "./pages/checkout";
import AboutPage from "./pages/about";
import ContactPage from "./pages/contact";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "shop",
        Component: ShopPage,
      },
      {
        path: "shop/:id",
        Component: ProductDetailPage,
      },
      {
        path: "services",
        Component: ServicesPage,
      },
      {
        path: "services/:id",
        Component: ServiceDetailPage,
      },
      {
        path: "booking/:serviceId",
        Component: BookingPage,
      },
      {
        path: "dashboard",
        Component: DashboardPage,
      },
      {
        path: "profile",
        Component: DashboardPage,
      },
      {
        path: "checkout",
        Component: CheckoutPage,
      },
      {
        path: "about",
        Component: AboutPage,
      },
      {
        path: "contact",
        Component: ContactPage,
      },
    ],
  },
]);