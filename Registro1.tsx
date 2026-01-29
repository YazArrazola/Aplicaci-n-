import { useState } from "react";
import "./Registro2.css";

interface Registro {
  nombre: string;
  email: string;
  fecha: string;
}

export default function App() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [errores, setErrores] = useState<{ nombre?: string; email?: string }>({});
  const [progreso, setProgreso] = useState(0);
  const [guardando, setGuardando] = useState(false);
  const [exito, setExito] = useState(false);

  const validar = () => {
    const nuevosErrores: typeof errores = {};

    if (nombre.trim().length < 3) {
      nuevosErrores.nombre = "Mínimo 3 caracteres";
    }

    if (!email.includes("@")) {
      nuevosErrores.email = "Email no válido";
    }

    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const guardarRegistro = () => {
    const registros: Registro[] =
      JSON.parse(localStorage.getItem("registros") || "[]");

    registros.push({
      nombre,
      email,
      fecha: new Date().toLocaleString(),
    });

    localStorage.setItem("registros", JSON.stringify(registros));
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) return;

    setGuardando(true);
    setProgreso(0);
    setExito(false);

    let valor = 0;
    const intervalo = setInterval(() => {
      valor += 20;
      setProgreso(valor);

      if (valor >= 100) {
        clearInterval(intervalo);
        guardarRegistro();
        setGuardando(false);
        setExito(true);
        setNombre("");
        setEmail("");
      }
    }, 400);
  };

  return (
    <div className="card">
      <h1>Registro</h1>

      <form onSubmit={submit}>
        <label>Nombre</label>
        <input value={nombre} onChange={(e) => setNombre(e.target.value)} />
        {errores.nombre && <p className="error">{errores.nombre}</p>}

        <label>Email</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} />
        {errores.email && <p className="error">{errores.email}</p>}

        <button type="submit">Guardar</button>
      </form>

      {guardando && (
        <div className="progress-container">
          <p>Guardando registro...</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progreso}%` }} />
          </div>
        </div>
      )}

      {exito && <p className="success">✔ Registro almacenado</p>}
    </div>
  );
}
