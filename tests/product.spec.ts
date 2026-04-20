import {test,expect} from "@playwright/test"

// hooks
    test.beforeEach("setup", async ({page})=>{

    await page.goto("https://www.saucedemo.com/");
// se connecter
    await page.locator("#user-name").fill("standard_user");
    //saisir password
    await page.locator("#password").fill("secret_sauce");
    //click sur le brn login
    await page.locator("#login-button").click();

})

test("Add_to_card",{tag:'@smoke'}, async ({page})=>{
    //add product
    // Assertion pour verifier la page
    await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
    //click sur le btn add to card
    await page.locator("#add-to-cart-sauce-labs-backpack").click()
    // Assertion; pour verifier si le btn remove apparait
    await expect(page.locator("#remove-sauce-labs-backpack")).toBeVisible()
    //Assertion ; pour verifier le 1 sur le panier
    await expect(page.locator('[data-test="shopping-cart-badge"]')).toHaveText("1")
    //click sur le panier
    await page.locator('[data-test="shopping-cart-link"]').click()
    // Assertion , verifier que je suis rediriger a la page suivante
    await expect(page).toHaveURL("https://www.saucedemo.com/cart.html")

})