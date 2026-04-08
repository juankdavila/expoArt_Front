import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { ObraDTO, ObrasCreacionDTO } from '../../../modelos/obras';
import { ObraService } from '../../services/obra.service';
import { InputImg } from '../input-img/input-img';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatSelectModule,InputImg],
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css']
})
export class Formulario implements OnInit {

  private obraService = inject(ObraService);
  @Input() modelo?: ObraDTO;
  @Input() categoriaSeleccionada?: number | null = null;
  @Output() posteoFormulario = new EventEmitter<ObrasCreacionDTO>();
  @Output() cancelarFormulario = new EventEmitter<void>();
  @Output() obraCreada = new EventEmitter<ObrasCreacionDTO>();
  imagenSeleccionada!: File;

  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    titulo: ['', Validators.required],
    descripcion: ['', Validators.required],
    precio: [0, Validators.required],
    categoriaId: [null as number | null, Validators.required],

  });

  ngOnInit(): void {
    if (this.categoriaSeleccionada) {
      this.form.patchValue({ categoriaId: this.categoriaSeleccionada });
    }

    if (this.modelo) {
      this.form.patchValue({
        titulo: this.modelo.titulo,
        descripcion: this.modelo.descripcion,
        precio: this.modelo.precio,
        categoriaId: this.modelo.categoriaId ?? null,

      });
    }
  }

  obtenerMensajeError(campo: string): string {
    const control = this.form.get(campo);
    if (!control || !control.errors) return '';

    if (control.hasError('required')) return 'El campo es obligatorio';
    if (control.hasError('maxPalabras')) {
      const error = control.getError('maxPalabras');
      return `Máximo ${error.max} palabras (actual: ${error.actual})`;
    }
    return '';
  }
  archivoSeleccionado(event: File) { this.imagenSeleccionada = event; }

  guardarCambios(): void {
  if (this.form.invalid || !this.imagenSeleccionada) {
    this.form.markAllAsTouched();
    return;
  }
this.obraService.subirImagen(this.imagenSeleccionada).subscribe(url => {
  const obra: ObrasCreacionDTO = {
    titulo: this.form.value.titulo!,
    descripcion: this.form.value.descripcion!,
    precio: this.form.value.precio!,
    categoriaId: this.form.value.categoriaId!,
    imagen: url // URL devuelta por backend
  };

  this.posteoFormulario.emit(obra);
});
  }


  cancelar(): void {
    this.form.reset();
    this.cancelarFormulario.emit();
  }
}
