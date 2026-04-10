import { ChangeDetectorRef, Component } from '@angular/core';
import { Sevice } from '../sevice';
import { Card } from "../card/card";

@Component({
  selector: 'app-product',
  imports: [Card],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product {
  item:any[]=[];
  constructor(public api:Sevice,public cdr:ChangeDetectorRef){}
  ngOnInit(){
    this.api.getproduct().subscribe((data:any)=>{
      this.item=data;
      this.cdr.detectChanges();
  })
}
}
