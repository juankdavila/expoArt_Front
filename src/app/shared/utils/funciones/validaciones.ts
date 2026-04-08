import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function maxPalabras(max: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    if (!control.value) return null;

    const palabras = control.value
      .trim()
      .split(/\s+/) // separa por espacios
      .filter((p: string | any[]) => p.length > 0);

    if (palabras.length > max) {
      return {
        maxPalabras: {
          actual: palabras.length,
          max
        }
      };
    }

    return null;
  };
}
