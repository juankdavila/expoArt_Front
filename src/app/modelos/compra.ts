export interface CompraDetalleDTO {
  obraId: number;
  titulo: string;
  artista: string;
  categoria: string;
  precioUnitario: number;
  cantidad: number;
  subtotal: number;
  imagen: string;
}

export interface CompraDTO {
  compraId: number;
  estado: 'Pendiente' | 'Finalizado';
  total: number;
  detalles: CompraDetalleDTO[];
}
