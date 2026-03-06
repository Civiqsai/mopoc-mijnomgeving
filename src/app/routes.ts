import { createBrowserRouter } from "react-router";
import { Layout } from "./components/Layout";
import { CenterCockpit } from "./components/CenterCockpit";
import { BerichtenboxPage } from "./components/pages/BerichtenboxPage";
import { MijnZakenPage } from "./components/pages/MijnZakenPage";
import { IdentiteitPage } from "./components/pages/IdentiteitPage";
import { FinancienPage } from "./components/pages/FinancienPage";
import { WerkPage } from "./components/pages/WerkPage";
import { GezondheidPage } from "./components/pages/GezondheidPage";
import { WonenPage } from "./components/pages/WonenPage";
import { VervoerPage } from "./components/pages/VervoerPage";
import { OnderwijsPage } from "./components/pages/OnderwijsPage";
import { InstellingenPage } from "./components/pages/InstellingenPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: CenterCockpit },
      { path: "berichtenbox", Component: BerichtenboxPage },
      { path: "mijnzaken", Component: MijnZakenPage },
      { path: "identiteit", Component: IdentiteitPage },
      { path: "financien", Component: FinancienPage },
      { path: "werk", Component: WerkPage },
      { path: "gezondheid", Component: GezondheidPage },
      { path: "wonen", Component: WonenPage },
      { path: "vervoer", Component: VervoerPage },
      { path: "onderwijs", Component: OnderwijsPage },
      { path: "instellingen", Component: InstellingenPage },
      { path: "*", Component: CenterCockpit },
    ],
  },
]);
