import { HttpParams } from "@angular/common/http";

export function construirQueryParams(obj: Record<string, any>): HttpParams {
  let queryParams = new HttpParams();

  for (const propiedad of Object.keys(obj)) {
    const valor = obj[propiedad];
    if (valor !== null && valor !== undefined) {
      queryParams = queryParams.append(propiedad, valor.toString());
    }
  }

  return queryParams;
}
