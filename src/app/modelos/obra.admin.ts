export interface ObraAdminDTO {
  obraId: number;
  titulo: string;
  imagen: string;
  descripcion: string;
  estado_Obra: number;
  fechaPublicacion?: string;

  nombreUsuario: string;
  nombreCategoria: string;
  destacada: boolean;

}
