import { CompraService } from './../../shared/services/compra.service';
import { Component, OnInit } from '@angular/core';
import { CarritoService } from '../../shared/services/carrito.service';
import { AuthService } from '../../shared/services/auth.service';
import { CarritoDetalleDTO } from '../../modelos/carrito.detalle';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import jsPDF from 'jspdf';
import { ComprobanteCompra } from '../../modelos/Compra.detalle';
import { PagosService } from '../../shared/services/pago.service';
import { PagosDTO } from '../../modelos/pagos';

@Component({
  selector: 'app-carrito',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './carrito.html',
  styleUrls: ['./carrito.css']
})
export class Carrito implements OnInit {
  usuario: any = null;
  carritoId!: number;
  listaCarrito: CarritoDetalleDTO[] = [];
  compraRealizada = false;
  totalCarrito = 0;
  compraId!: number;
  mostrarModalPago = false;
  tipoPago: string = 'Transferencia';
  bancos: any[] = [];
  bancoSeleccionadoId = ''; // solo el ID del banco


  constructor(private carritoService: CarritoService,
              private authService: AuthService,
              private compraService: CompraService,
              private pagoService: PagosService) {}

  ngOnInit(): void {
    // Obtener usuario actual
    this.authService.usuario$.subscribe(user => {
      this.usuario = user;
      if (this.usuario?.id) {
        this.cargarCarrito();
      }
    });
  }

  cargarCarrito() {
  this.carritoService.obtenerCarrito(this.usuario.id).subscribe({
    next: carrito => {
      this.carritoId = carrito.carritoId;
      this.listaCarrito = carrito.detalles;
      this.calcularTotal();
    },
    error: err => console.error(err)
  });
}


  calcularTotal() {
    this.totalCarrito = this.listaCarrito.reduce((acc, item) => {
      const precio = item.obra.precio || 0;
      const cantidad = item.cantidad || 1;
      return acc + precio * cantidad;
    }, 0);
  }

  actualizarCantidad(item: CarritoDetalleDTO) {
  if (item.cantidad < 1) item.cantidad = 1;

  this.carritoService.actualizarCantidad(item.detalleId, item.cantidad)
    .subscribe(() => this.calcularTotal());
}


  eliminarItem(detalleId: number) {
    if (!this.carritoId) return;
    this.carritoService.eliminarItem(detalleId).subscribe({
      next: () => {
        this.listaCarrito = this.listaCarrito.filter(x => x.detalleId !== detalleId);
        this.calcularTotal();
        Swal.fire('✔️ Eliminado', 'Item eliminado del carrito', 'success');
      },
      error: err => Swal.fire('⚠️ Error', 'No se pudo eliminar el item', 'error')
    });
  }
  solicitarContacto(item: CarritoDetalleDTO) {
  if (!this.usuario) {
    Swal.fire('Atención', 'Debes iniciar sesión', 'warning');
    return;
  }

  const contacto = {
    Nombre: this.usuario.nombre,
    Email: this.usuario.email,
    Mensaje: 'Estoy interesado en tu obra y quiero acordar valores y entrega.'
  };

  this.compraService.solicitarContacto(item.obra.obraId, contacto).subscribe({
    next: res => Swal.fire('✔️ Contacto enviado', res.mensaje, 'success'),
    error: err => {
      const mensaje = err.error?.mensaje || 'No se pudo enviar el contacto';
      Swal.fire('Error', mensaje, 'error');
    }
  });
}




  enviarpedido() {
    if (!this.usuario?.id) {
      Swal.fire('Atención', 'Debes iniciar sesión para realizar la compra', 'warning');
      return;
    }

    this.carritoService.vaciarCarrito(this.carritoId).subscribe({
      next: () => {
        this.listaCarrito = [];
        this.totalCarrito = 0;

        Swal.fire('✔️ Pedido enviado', '¡Compra realizada con éxito!', 'success');
      },
      error: err => Swal.fire('Error', 'No se pudo completar la compra', 'error')
    });
  }
  /*abrirModalPago() {

  if (!this.usuario?.id) {
    Swal.fire('Atención', 'Debes iniciar sesión para realizar el pago', 'warning');
    return;
  }

  if (!this.compraId) {
    Swal.fire('Primero debes registrar la compra', 'warning');
    return;
  }

  this.mostrarModalPago = true;
  this.tipoPago = 'Transferencia';
  this.bancoSeleccionadoId = '';

  // correcto con tu servicio actual
  this.metodoPagoService.getBancos()
    .subscribe(res => this.bancos = res);
}



  cerrarModalPago() {
    this.mostrarModalPago = false;
    this.tipoPago = 'Transferencia';
    this.bancoSeleccionadoId = '';
  }

  confirmarPago() {

  if (!this.compraId) {
    Swal.fire('No existe una compra pendiente', 'warning');
    return;
  }

  if (this.tipoPago === 'Transferencia' && !this.bancoSeleccionadoId) {
    Swal.fire('Debe seleccionar un banco', 'warning');
    return;
  }

  const pagoDTO: PagosDTO = {
    TipoPago: this.tipoPago,
    BancoId: this.tipoPago === 'Transferencia'
      ? Number(this.bancoSeleccionadoId)
      : undefined
  };

  this.metodoPagoService.realizarPago(this.compraId, pagoDTO).subscribe({
    next: () => {

      // vaciar carrito SOLO cuando el pago fue exitoso
      this.carritoService.vaciarCarrito(this.carritoId).subscribe(() => {

        this.listaCarrito = [];
        this.totalCarrito = 0;
        this.compraId = 0;
        this.mostrarModalPago = false;

        Swal.fire('✔️ Pago realizado', 'Compra completada con éxito', 'success');
      });

    },
    error: err =>
      Swal.fire('Error', err.error?.mensaje || 'No se pudo realizar el pago', 'error')
  });
}*/


finalizarCompra() {

  if (!this.usuario?.id) {
    Swal.fire('Atención', 'Debes iniciar sesión', 'warning');
    return;
  }

  this.compraService.finalizarCompra(this.usuario.id).subscribe({
    next: (res: any) => {

      this.compraId = res.compraId;

      Swal.fire({
        icon: 'success',
        title: 'Compra registrada',
        html: `Tu compra #${this.compraId} está en estado <b>Pendiente</b>.`,
        showCancelButton: true,
        confirmButtonText: 'Generar comprobante',
        cancelButtonText: 'Cerrar'
      }).then(result => {

        if (result.isConfirmed) {

          // 🔥 AHORA SÍ llamamos al endpoint correcto
          this.compraService.generarComprobante(this.compraId)
            .subscribe((comp: any) => {

              // 👉 generar el PDF
              this.generarComprobante(comp);

              // 👉 limpiar carrito en pantalla
              this.listaCarrito = [];
              this.totalCarrito = 0;
            });

        }

      });

    },
    error: err =>
      Swal.fire('Error', err.error?.mensaje || 'No se pudo registrar la compra', 'error')
  });
}





  /*generarComprobante(res: any) {
    const doc = new jsPDF();
    // Aquí agregar tu lógica de pdf con logo, items, total, etc.
    doc.text(`Comprobante Compra #${res.compraId}`, 20, 20);
    doc.save(`comprobante_${res.compraId}.pdf`);
  }*/

    private convertirImagenABase64(url: string): Promise<string> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.crossOrigin = 'anonymous';

    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.width;
      canvas.height = img.height;

      const ctx = canvas.getContext('2d');
      if (!ctx) {
        reject('No se pudo obtener el contexto');
        return;
      }

      ctx.drawImage(img, 0, 0);
      resolve(canvas.toDataURL('http://localhost:5201'));
    };

    img.onerror = () => reject('No se pudo cargar la imagen');

    img.src = url;
  });
}

async generarComprobante(res: ComprobanteCompra) {
  const doc = new jsPDF();
  let y = 20;

  // 🔹 Logo
  const logo = '/img/logoExpoArt.png'; 
  try {
    doc.addImage(logo, 'PNG', 10, 10, 30, 30);
  } catch {}

  // 🔹 Título
  doc.setFontSize(18);
  doc.text('Comprobante de Compra - expoArt', 105, 25, { align: 'center' });

  doc.setFontSize(12);

  // 🔹 Datos del comprobante y cliente
  doc.text(`Comprobante #: ${res.compraId}`, 20, 50);
  doc.text(`Cliente: ${this.usuario?.nombre || 'Cliente desconocido'}`, 120, 50); // reemplaza res.cliente si tienes nombre del usuario
  doc.text(`Fecha: ${new Date(res.fecha).toLocaleString()}`, 20, 60);
  doc.text(`Correo: ${this.usuario?.email || 'Correo no disponible'}`, 120, 60); // reemplaza res.correo si tienes email
  doc.text(`Estado: ${res.estado}`, 20, 70);
  doc.text(`Total: $${res.total}`, 20, 80);

  doc.line(20, 85, 190, 85);

  y = 95;

  // 🔹 Encabezado tabla
  doc.setFontSize(12);
  doc.text('Obra', 20, y);
  doc.text('Artista', 70, y);
  doc.text('Categoría', 120, y);
  doc.text('Cantidad', 160, y);
  doc.text('Precio', 180, y);

  y += 10;

  let subtotal = 0;

  for (const d of res.detalles) {
    // ⚠️ Manejo de imagen de la obra
    if (d.imagen) {
      try {
        const base64 = await this.convertirImagenABase64('http://localhost:5201' + d.imagen);
        doc.addImage(base64, 'JPEG', 20, y, 30, 30);
        y += 35;
      } catch {
        console.warn('No se pudo cargar la imagen de:', d.titulo);
      }
    }

    // ⚡ Salto de página automático
    if (y > 270) {
      doc.addPage();
      y = 20;
    }

    // Texto de la obra
    doc.text(d.titulo, 20, y);
    doc.text(d.artista, 70, y);
    doc.text(d.categoria, 120, y);
    doc.text(String(d.cantidad), 160, y);
    doc.text(`$${d.precioUnitario}`, 180, y);

    subtotal += d.precioUnitario * d.cantidad;
    y += 10;
  }

  doc.line(20, y + 5, 190, y + 5);

  // 🔹 Subtotal, IVA y total a pagar
  const iva = subtotal * 0.15;
  const totalPagar = subtotal + iva;

  doc.text(`Subtotal: $ ${subtotal.toFixed(2)}`, 140, y + 15);
  doc.text(`IVA (15%): $ ${iva.toFixed(2)}`, 140, y + 25);
  doc.text(`Total a pagar: $ ${totalPagar.toFixed(2)}`, 140, y + 35);

  doc.text('Gracias por tu compra en ExpoArt', 105, y + 50, { align: 'center' });

  // 🔹 Guardar PDF
  doc.save(`comprobante_${res.compraId}.pdf`);
}


}


