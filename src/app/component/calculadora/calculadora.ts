import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-calculadora',
  imports: [FormsModule],
  templateUrl: './calculadora.html',
  styleUrl: './calculadora.css',
})
export class Calculadora {
  
  //Atributos

  resultado = 0;

  n1 =0;
  n2=0;

  //Metodos

  sumar(){
    this.resultado = this.n1 + this.n2;
    
    
  }

  restar(){

    this.resultado = this.n1 - this.n2;

  }

  dividir(){
    if (this.n2 === 0) {
      alert("Error, no es posible dividir entre cero");
      this.resultado = 0;
    } else {
      this.resultado = this.n1 / this.n2;
    }
  }

  multiplicar(){

    this.resultado = this.n1 * this.n2;

  }
}
