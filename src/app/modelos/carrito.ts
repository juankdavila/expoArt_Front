import { CarritoDetalleDTO } from "./carrito.detalle";

export interface CarritoDTO {
  carritoId: number;
  usuarioId: number;
  fechaCreacion: string;
  total: number;
  detalles: CarritoDetalleDTO[];
}
