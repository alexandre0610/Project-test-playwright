import {test,expect} from '@playwright/test'

//effectuer le beforeEach , action que nos test doivent demarrer avant chaque test, il prepare nos environnement 
test.beforeEach("setup", async ({page})=>{
    await page.goto("https://www.saucedemo.com/");
})
// effectuer le afterEach, mener a faire un bon nettoyage de nos scripts et les rendre propre pour les prochains test
test.afterEach("tearDown", async({page})=>{
    await page.context().clearCookies(); // effacer les cookies
    await page.evaluate(()=>localStorage.clear()); // supression de tooken
})


test("test valid",{tag:'@smoke'}, async ({page})=>{
// Acceder à la page de connexion
    // await page.goto("https://www.saucedemo.com/");
// saisir le user name et le password 
    await page.getByRole("textbox",{name:"Username"}).fill("standard_user");
    await page.getByRole("textbox",{name:"Password"}).fill("secret_sauce");
    // click sur le btn
    await page.getByRole("button",{name:"Login"}).click();
    // Assertion
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
    
})

test("test invalid",{tag:['@e2e','@regression']}, async ({page})=>{
// Acceder à la page de connexion
    // await page.goto("https://www.saucedemo.com/");
// saisir le user name et le password 
    await page.getByRole("textbox",{name:"Username"}).fill("Alexandre");
    await page.getByRole("textbox",{name:"Password"}).fill("Alexandre");
    // click sur le btn
    await page.getByRole("button",{name:"Login"}).click();
    // Assertion
    await expect(page.getByRole("heading", {name:"Epic sadface: Username and password do not match any user in this service"})).toBeVisible();
    
})
