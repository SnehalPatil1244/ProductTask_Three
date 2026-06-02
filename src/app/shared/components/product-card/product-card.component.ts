import { Component, OnInit } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { IEnumProduct, Iproduct } from '../../models/product';
import { pipe } from 'rxjs';

@Component({
  selector: 'app-product-card',
  templateUrl: './product-card.component.html',
  styleUrls: ['./product-card.component.scss']
})
export class ProductCardComponent implements OnInit {
ProductArr !: Iproduct[]
ProductEnum = IEnumProduct
  constructor( private productservice : ProductService) { }

  ngOnInit(): void {
    this.productservice.fetchproducts()
    .subscribe({
      next : data => {
        this.ProductArr = data
      }
    })
  }
  onPStatusChange(pId :string , Porductstatus : IEnumProduct){
    this.productservice.statuschange(pId,Porductstatus)
  }

  trackByFun(index : number, product : Iproduct){
    return product.pId
  }

}
