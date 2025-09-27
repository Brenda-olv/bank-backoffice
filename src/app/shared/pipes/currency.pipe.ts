import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'currencyBRL',
})
export class CurrencyBrlPipe implements PipeTransform {
  transform(value: number | string): string {
    if (value == null) return 'R$ 0,00';
    const numberValue =
      typeof value === 'string'
        ? parseFloat(value.toString().replace(',', '.'))
        : value;
    return numberValue.toLocaleString('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    });
  }
}
