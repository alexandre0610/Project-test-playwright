import{test,expect} from '@playwright/test'
import { loginpom } from '../pages/loginpom.page.ts'
// Declarer une var qui va avoir l'instance de pom login
let lp:loginpom;

test.beforeEach("setup", async({page})=>{
    await page.goto("https://www.saucedemo.com/");
    lp = new loginpom(page);
})

test("login valid",{tag:'@pomvalide'}, async({page})=>{
    // await lp.saisirUsername("standard_user");
    // await lp.saisirPassword("secret_sauce");
    // await lp.clickLogin();

      await lp.seConnecter("standard_user","secret_sauce")
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
})

test("login invalid",{tag:'@pom'} ,async({page})=>{
    // await lp.saisirUsername("Alexandre");
    // await lp.saisirPassword("Alexandre");
    // await lp.clickLogin();
// pour optimiser le code et rendre plus lisible , plus court
    await lp.seConnecter("Alexandre","Alexandre");
    // await expect(lp.getMessError()).toContain("Epic sadface: Username and password do not match any user in this service");

    const erreurMSg = await lp.getMessError().textContent();
    expect(erreurMSg).toBe("Epic sadface: Username and password do not match any user in this service")
})
