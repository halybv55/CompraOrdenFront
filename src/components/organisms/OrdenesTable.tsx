import { useEffect, useState } from "react";
import api from "../../api/axiosConfig";

type Orden = {
  codigo: number;
  proveedor: string;
  fecha: string;
  producto: string;
  cantidad: number;
  total: number;
};

export const OrdenesTable = () => {
  const [ordenes, setOrdenes] = useState<Orden[]>([]);

  useEffect(() => {
    api.get("/ordenes-compra").then((res) => setOrdenes(res.data));
  }, []);

  return (
    <table border={1}>
      <thead>
        <tr>
          <th>Código</th>
          <th>Proveedor</th>
          <th>Fecha</th>
          <th>Producto</th>
          <th>Cant.</th>
          <th>Total</th>
        </tr>
      </thead>
      <tbody>
        {ordenes.map((o) => (
          <tr key={o.codigo}>
            <td>{o.codigo}</td>
            <td>{o.proveedor}</td>
            <td>{o.fecha}</td>
            <td>{o.producto}</td>
            <td>{o.cantidad}</td>
            <td>{o.total}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
