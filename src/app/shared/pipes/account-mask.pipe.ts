import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'accountMask',
})
export class AccountMaskPipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return '';
    const cleaned = value.replace(/\D/g, '').slice(0, 6);
    return cleaned.replace(/(\d{5})(\d)/, '$1-$2');
  }
}
