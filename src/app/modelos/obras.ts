import { Categorias } from './../pages/categorias/categorias';
export interface ObraDTO {
  obraId: number;            // ObraID
  usuarioId: number;         // UsuarioID
  categoriaId: number;       // CategoriaID
  titulo: string;            // Titulo
  descripcion: string | null;        // Descripcion
  imagen: string;            // Imagen
  fechaPublicacion: string| null;    // FechaPublicacion
  precio: number;
  nombreUsuario: string;
  nombreCategoria: string;
  disponible: boolean | null;       // Disponible
  estado_Obra: number      // estado_obra (0 = pendiente, 1 = aprobado, 2 = rechazado)
  destacada: boolean;       // Destacada
}


export interface ObrasCreacionDTO {
  titulo: string;
  descripcion: string;
  imagen: string;
  precio: number;
  categoriaId: number;
}

