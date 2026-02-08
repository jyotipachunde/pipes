import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 's'
})
export class SPipe implements PipeTransform {

  transform(value: string, num:number=5): string {
    return value.split(' ').slice(0, num).join(' ');
  }

}
