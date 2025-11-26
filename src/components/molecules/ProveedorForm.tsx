import { useState } from "react";
import { Input } from "../atoms/Input";
import { Button } from "../atoms/Button";
import api from "../../api/axiosConfig";

export const ProveedorForm = () => {
  const [form, setForm] = useState({
    codigo: "",
    nombre: "",
    categoria: "",
    calificacion: "",
  });

  const handleChange = (e: any) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    await api.post("/proveedor", {
      ...form,
      codigo: Number(form.codigo),
      calificacion: Number(form.calificacion)
    });
    alert("Proveedor creado!");
  };

  return (
    <form onSubmit={(e) => e.preventDefault()}>
      <Input label="Código" name="codigo" value={form.codigo} onChange={handleChange} />
      <Input label="Nombre" name="nombre" value={form.nombre} onChange={handleChange} />
      <Input label="Categoría" name="categoria" value={form.categoria} onChange={handleChange} />
      <Input label="Calificación" name="calificacion" value={form.calificacion} onChange={handleChange} />
      <Button type="submit" label="Crear" onClick={handleSubmit} />
    </form>
  );
};
