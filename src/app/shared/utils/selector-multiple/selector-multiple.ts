import { Component, Input } from '@angular/core';
import { SelectorDTO } from './selector';


@Component({
  selector: 'app-selector-multiple',
  imports: [],
  templateUrl: './selector-multiple.html',
  styleUrl: './selector-multiple.css'
})
export class SelectorMultiple {
  @Input({required:true})
  Seleccionado!: SelectorDTO[];

  @Input({required:true})
  NoSeleccionado!: SelectorDTO[];

  seleccionar(elemento: SelectorDTO, indice: number){
    this.Seleccionado.push(elemento);
    this.NoSeleccionado.splice(indice,1);
  }

  deseleccionar(elemento: SelectorDTO,indice: number){
    this.NoSeleccionado.push(elemento);
    this.Seleccionado.splice(indice,1);
  }

  seleccionarTodo(){
    this.Seleccionado.push(...this.NoSeleccionado);
    this.NoSeleccionado.length=0;
  }

  deseleccionarTodo(){
    this.NoSeleccionado.push(...this.Seleccionado);
    this.Seleccionado.length=0;
  }

}
