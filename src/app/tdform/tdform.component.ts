import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm, NgModel } from '@angular/forms';


@Component({
  selector: 'app-tdform',
  templateUrl: './tdform.component.html',
  styleUrls: ['./tdform.component.css']
})
export class TdformComponent implements OnInit {
  @ViewChild('signupform') signupform!: NgForm;
  mocarr=[
    {mode:'email',
      id:123
    },
    {
      mode:'phone',
      id:456
    }

  ]

  constructor() { }

  ngOnInit(): void {
    console.log(NgForm);
  }

  onSubmit(): void {
    console.log(this.signupform);
  }

}
