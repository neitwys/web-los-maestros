import { llamarApi } from "./api";

export interface MensajeContacto {
    id: number;
    nombre: string;
    correo: string;
    telefono: string | null;
    mensaje: string;
    fechaCreacion: string;
}

export function obtenerMensajes(): Promise<MensajeContacto[]> {
    return llamarApi<MensajeContacto[]>("/mensaje/mensajes/listar");
}