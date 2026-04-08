import { Categorias } from './../pages/categorias/categorias';
export interface CarritoDetalleDTO {
  detalleId: number;
  obraId: number;
  cantidad: number;
  obra: {
    obraId: number;
    titulo: string;
    precio: number;
    imagen: string;
    nombreUsuario: string;
    nombreCategoria: string;

  };
}
