import { createBrowserRouter } from "react-router";
import { Root } from "./components/root";
import { HomePage } from "./components/home-page";
import { GalleryPage } from "./components/gallery-page";
import { VirtualTourPage } from "./components/virtual-tour-page";
import { ArtworkDetailPage } from "./components/artwork-detail-page";
import { AdminDashboard } from "./components/admin-dashboard";
import { ArtistDashboard } from "./components/artist-dashboard";
import { CuratorDashboard } from "./components/curator-dashboard";
import { LoginPage } from "./components/login-page";
import { NotFound } from "./components/not-found";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: "gallery", Component: GalleryPage },
      { path: "virtual-tour", Component: VirtualTourPage },
      { path: "artwork/:id", Component: ArtworkDetailPage },
      { path: "admin", Component: AdminDashboard },
      { path: "artist", Component: ArtistDashboard },
      { path: "curator", Component: CuratorDashboard },
      { path: "login", Component: LoginPage },
      { path: "*", Component: NotFound },
    ],
  },
]);
