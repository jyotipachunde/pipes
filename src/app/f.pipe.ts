import { Pipe, PipeTransform } from '@angular/core';
import { istring } from './app.component';

@Pipe({
  name: 'f',
  pure:false
})
export class FPipe implements PipeTransform {

  transform(arr: istring[], searchval: string, selected: string): istring[] {
    if(!arr|| !searchval) {
      return arr
    }
    searchval=searchval.toLowerCase();
    return arr.filter(p=>{
      return p[selected as keyof istring]?.toLowerCase().includes(searchval);
    })
  }

}
