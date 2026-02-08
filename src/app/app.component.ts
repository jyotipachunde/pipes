import { Component } from '@angular/core';
export interface istring{
  name:string,
  lname:string
}
@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  searchval : string=''
  selected : string=''

  title = 'second';
 arr:Array<istring>=[
    {
      name:'jyoti',
      lname:'pachunde'
    },
    {
      name:'priti',
      lname:'pachunde2'
    },
    {
      name:'kriti',
      lname:'bhunde'
    },
    {
      name:'swati',
      lname:'sinde'
    }
  ];


 
  title1='Lorem ipsum, dolor sit amet consectetur adipisicing elit. Quo, dolores. Deserunt asperiores quaerat, sit exercitationem quidem, in ducimus minima libero at voluptates cumque animi ut nam dit provident repellat vel!';
}
