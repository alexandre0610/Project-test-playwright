import{Page} from '@playwright/test'

export class loginpom{
   readonly page:Page;

   constructor(p:Page){
    this.page = p;
   }


   //locator 
   elements={
        username:()=>this.page.locator("#user-name"),
        password:()=>this.page.locator("#password"),
        btn_login:()=>this.page.locator("#login-button"),
        errormsg:()=>this.page.locator('[data-test="error"]')
   }

   //methodes ou bien les actions
   async saisirUsername(u:string){
    await this.elements.username().fill(u);
   }
   async saisirPassword(p:string){
    await this.elements.password().fill(p);
   }
   async clickLogin(){
    await this.elements.btn_login().click();
   }
    getMessError(){
    return this.elements.errormsg();
   }
   // pour optimiser le code , au lieu de mener tous ces actions , c'est mieux de leurs resumer en une action,
   async seConnecter(u:string,p:string ){     
      await this.saisirUsername(u);
      await this.saisirPassword(p);
      await this.clickLogin();
   }
   
   


}