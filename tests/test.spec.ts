import{test,expect } from '@playwright/test';

test('first test', async function ({page}) {
    // aller au site sauce demo
    await page.goto("https://www.saucedemo.com/")
    
})

// avec la fonction fléché : plus lisible et courte
test('second test',{tag:"@invalide"}, async({page})=> {
    // aller au site sauce demo
    await page.goto("https://www.saucedemo.com/")
    
    
})

// test("login valid", async({page})=> {

//     // acceder la page d'acceuil
//     await page.goto("https://www.saucedemo.com/");
//     // saisir le username
//     await page.locator("user-name").fill("standard_user");
//     // saisir le mot de ^passe
//     await page.locator("password").fill("secret_sauce");
//     // effectuer l'assertion en verifiant si je suis rediriger vers la page suivante
//     await  expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");

// })


