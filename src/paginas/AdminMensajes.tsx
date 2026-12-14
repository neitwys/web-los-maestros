import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { obtenerMensajes, type MensajeContacto } from "../services/mensajeService";

function mostrarFecha(fecha: string): string {
    const fechaMensaje = new Date(fecha);

    if (Number.isNaN(fechaMensaje.getTime())) return fecha;

    return new Intl.DateTimeFormat("es-CL", {
        dateStyle: "medium",
        timeStyle: "short",
    }).format(fechaMensaje);
}

function AdminMensajes() {
    const [mensajes, setMensajes] = useState<MensajeContacto[]>([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState("");

    const cargarMensajes = useCallback(async () => {
        setCargando(true);
        setError("");

        try {
            setMensajes(await obtenerMensajes());
        } catch (e) {
            setError(e instanceof Error ? e.message : "No se pudieron cargar los mensajes.");
        } finally {
            setCargando(false);
        }
    }, []);

    useEffect(() => {
        void cargarMensajes();
    }, [cargarMensajes]);

    return (
        <main className="container py-5 flex-grow-1">
            <Link to="/admin" className="text-decoration-none small">
                <i className="bi bi-arrow-left me-1"></i>Volver al panel
            </Link>

            <div className="my-3">
                <h1 className="fw-bold text-dark mb-1">Mensajes de contacto</h1>
                <p className="text-muted mb-0">
                    Consultas recibidas desde el formulario de contacto.
                </p>
            </div>

            {error && (
                <div className="alert alert-danger d-flex flex-wrap justify-content-between align-items-center gap-2" role="alert">
                    <span>{error}</span>
                    <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => void cargarMensajes()}>
                        Reintentar
                    </button>
                </div>
            )}

            {cargando ? (
                <div className="text-center py-5" role="status">
                    <span className="spinner-border spinner-border-sm me-2" aria-hidden="true"></span>
                    Cargando mensajes...
                </div>
            ) : mensajes.length === 0 ? (
                <div className="alert alert-light border text-center" role="status">
                    <i className="bi bi-envelope me-2"></i>
                    No hay mensajes de contacto todavía.
                </div>
            ) : (
                <>
                    <p className="text-muted small">{mensajes.length} mensajes recibidos</p>

                    <div className="d-flex flex-column gap-3">
                        {mensajes.map((mensaje) => (
                            <article key={mensaje.id} className="card shadow-sm border-0">
                                <div className="card-body p-4">
                                    <div className="d-flex flex-wrap justify-content-between align-items-start gap-2 mb-3">
                                        <div>
                                            <h2 className="h5 fw-bold mb-1">{mensaje.nombre}</h2>
                                            <a href={`mailto:${mensaje.correo}`} className="text-decoration-none">
                                                <i className="bi bi-envelope me-1"></i>{mensaje.correo}
                                            </a>
                                            {mensaje.telefono && (
                                                <div className="mt-1">
                                                    <a href={`tel:${mensaje.telefono}`} className="text-decoration-none text-muted small">
                                                        <i className="bi bi-telephone me-1"></i>{mensaje.telefono}
                                                    </a>
                                                </div>
                                            )}
                                        </div>

                                        <time className="text-muted small" dateTime={mensaje.fechaCreacion}>
                                            <i className="bi bi-clock me-1"></i>
                                            {mostrarFecha(mensaje.fechaCreacion)}
                                        </time>
                                    </div>

                                    <div className="bg-light rounded p-3" style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>
                                        {mensaje.mensaje}
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </>
            )}
        </main>
    );
}

export default AdminMensajes;