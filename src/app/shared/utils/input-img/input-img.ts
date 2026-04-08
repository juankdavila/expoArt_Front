import { Component, EventEmitter, Input, Output } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';

@Component({
  selector: 'app-input-img',
  standalone: true,
  imports: [MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MatInputModule, MatSelectModule],
  templateUrl: './input-img.html',
  styleUrls: ['./input-img.css']
})
export class InputImg {
  @Input() urlImagenActual?: string;
  @Input() titulo: string = 'Subir imagen';
  @Output() archivoSeleccionado = new EventEmitter<File>();
  preview?: string;
  // Método correcto
  onFileSelected(event: any) {
    const file = event.target.files[0];
    if (file) {
      this.archivoSeleccionado.emit(file);
      // Generar preview
      const reader = new FileReader();
      reader.onload = () => {
        this.preview = reader.result as string; };
        reader.readAsDataURL(file);
      }
    }
}

