import { Page } from "@playwright/test";

export class productpom{
readonly page:Page ;

constructor(p:Page){
    this.page=p;

}

elments={
    btnAddToCart : ()=>this.page.locator("#add-to-cart-sauce-labs-backpack"),
    btnRemove: ()=>this.page.locator("#remove-sauce-labs-backpack"),
    affNombre1: ()=>this.page.locator('[data-test="shopping-cart-badge"]'),
    btnPanier: ()=>this.page.locator('[data-test="shopping-cart-link"]')
}
// methode ou action
async clickAddToCard(){
  await  this.elments.btnAddToCart().click();
}
getRemove(){
     return this.elments.btnRemove();
}
getNombre1(){
    return this.elments.affNombre1(); // l'action est une assertion
}
async clickBtnPanier(){
   await this.elments.btnPanier().click();
}

}