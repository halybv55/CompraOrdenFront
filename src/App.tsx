import { ProveedoresPage } from "./pages/ProveedoresPage";
import { OrdenesPage } from "./pages/OrdenesPage";

export default function App() {
  return (
    <div style={{ padding: 20 }}>
      <ProveedoresPage />
      <hr />
      <OrdenesPage />
    </div>
  );
}
