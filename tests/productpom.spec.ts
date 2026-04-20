import{test,expect} from "@playwright/test"
import { loginpom } from "../pages/loginpom.page";
import { productpom } from "../pages/productpom.page"
let pd : productpom ;
let lp:loginpom;

test.beforeEach("setup", async({page})=>{
    lp = new loginpom(page);
    pd = new productpom(page);
    await page.goto("https://www.saucedemo.com/");
    // await lp.saisirUsername("standard_user");
    // await lp.saisirPassword("secret_sauce");
    // await lp.clickLogin();

    await lp.seConnecter( "standard_user", "secret_sauce");
    
})

test("Add_product",{tag:'@pomvalide'}, async({page})=>{

    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    await pd.clickAddToCard() ;
    await expect(pd.getRemove()).toBeVisible();
    await expect(pd.getNombre1()).toHaveText("1");
    await pd.clickBtnPanier();

    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")

})