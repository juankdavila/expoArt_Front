import { Component, EventEmitter, inject, Input, OnInit, Output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { InputImg } from "../input-img/input-img";
import { ObraDTO, ObrasCreacionDTO} from '../../../modelos/obras';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule,
            MatSelectModule, InputImg],
  templateUrl: './formulario.html',
  styleUrls: ['./formulario.css']
})
export class Formulario implements OnInit {


  @Input() modelo?: ObraDTO;
  @Input() categoriaSeleccionada?: number | null = null;
  @Output() posteoFormulario = new EventEmitter<ObrasCreacionDTO>();
  @Output() cancelarFormulario = new EventEmitter<void>();
  @Output() obraCreada = new EventEmitter<ObrasCreacionDTO>();


  private formBuilder = inject(FormBuilder);

  form = this.formBuilder.group({
    titulo: ['', Validators.required],
    descripcion: ['', Validators.required],
    imagen: ['', Validators.required],
    precio: [0, Validators.required],
    categoriaId: [null as number | null, Validators.required]




  });

 ngOnInit(): void {

    // ✅ si viene categoría desde perfil
    if (this.categoriaSeleccionada) {
      this.form.patchValue({
        categoriaId: this.categoriaSeleccionada
      });
    }

    // ✅ si es edición
    if (this.modelo) {
      this.form.patchValue({
        titulo: this.modelo.titulo,
        descripcion: this.modelo.descripcion,
        imagen: this.modelo.imagen,
        precio: this.modelo.precio,
        categoriaId: this.modelo.categoriaId ?? null
      });
    }
  }

  obtenerMensajeError(campo: string): string {
    const control = this.form.get(campo);
    if (!control) return '';
    if (control.hasError('required')) return 'El campo es obligatorio';
    return '';
  }

  guardarCambios(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const obra: ObrasCreacionDTO = {
      titulo: this.form.value.titulo!,
      descripcion: this.form.value.descripcion!,
      imagen: this.form.value.imagen!,
      precio: this.form.value.precio!,
      categoriaId: this.form.value.categoriaId!
    };

  this.posteoFormulario.emit(obra);
  this.form.reset();
  }

  archivoSeleccionado(file: File) {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => this.form.patchValue({ imagen: reader.result as string });
  }

  cancelar(): void {
    this.form.reset();
    this.cancelarFormulario.emit();
  }
}
