import{test,expect } from '@playwright/test';



test( " login valid", async ({page})=>{
    // aller au site sauce demo
    await page.goto("https://www.saucedemo.com/");

    // saisir username
    await page.locator("#user-name").fill("standard_user");
    //saisir password
    await page.locator("#password").fill("secret_sauce");
    //click sur le brn login
    await page.locator("#login-button").click();
    //assertion: esq reellement je suis redirgé vers la page suivante (inventort)
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

    // Prendre une capture d'écran 
    await page.screenshot({path:"login valid.png",fullPage:true});
})

 test("login invalid", async({page})=>{

    await page.goto("https://www.saucedemo.com/");
// saisir le user name
    await page.locator("#user-name").fill("standard_user");
//saisir password(je mets un faux password pour generer le login invalid)
    await page.locator("#password").fill("Alexandre");
//click sur le btn login
    await page.locator("#login-button").click();

    // assertion , on retient le locator et le test de l'erreur
    // expect(page.locator('[data-test="error"]') ).toContainText("Epic sadface: Username and password do not match any user in this service")
    expect(page.locator('[data-test="error"]') ).toHaveText("Epic sadface: Username and password do not match any user in this service")
// await page.screenshot({path:"login invalid.png",fullPage:true}) : valable dans le cas ou invalide va fonctionner





// try{
//     await page.goto("https://www.saucedemo.com/");
// // saisir le user name
// await page.locator("#username").fill("standard_user");
// //saisir password(je mets un faux password pour generer le login invalid)
// await page.locator("#password").fill("Alexandre");
// //click sur le btn login
//     await page.locator("#login-button").click();

//     // assertion , on retient le locator et le test de l'erreur
//     // expect(page.locator('[data-test="error"]') ).toContainText("Epic sadface: Username and password do not match any user in this service")
// expect(page.locator('[data-test="error"]') ).toHaveText("Epic sadface: Username and password do not match any user in this service")
// // await page.screenshot({path:"login invalid.png",fullPage:true})
// }catch(error){
//     await page.screenshot({path:"login invalid1.png",fullPage:true})

// }

})