import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  imports: [FormsModule,CommonModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

   list:string="";
  array1:string[]=[];
    array2:string[]=[];
    array3:string[]=[];
  add():void{

    this.array1.push(this.list);
    this.list="";
  }

  inpro(item:string,i:number):void{

    this.array2.push(item);
    this.array1.splice(i,1);

  }

  complete(item:string,i:number):void{
 this.array3.push(item);
    this.array2.splice(i,1);

  }
}
