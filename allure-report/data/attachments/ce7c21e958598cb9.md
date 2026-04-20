# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: Login.spec.ts >> login invalid
- Location: tests\Login.spec.ts:22:6

# Error details

```
Error: expect(locator).toHaveText(expected) failed

Locator:  locator('[data-test="error"]')
Expected: "Epic sadface: Username and password do not match any user in this service"
Received: ""

Call log:
  - Expect "toHaveText" with timeout 5000ms
  - waiting for locator('[data-test="error"]')

```

# Test source

```ts
  1  | import{test,expect } from '@playwright/test';
  2  | 
  3  | 
  4  | 
  5  | test( " login valid", async ({page})=>{
  6  |     // aller au site sauce demo
  7  |     await page.goto("https://www.saucedemo.com/");
  8  | 
  9  |     // saisir username
  10 |     await page.locator("#user-name").fill("standard_user");
  11 |     //saisir password
  12 |     await page.locator("#password").fill("secret_sauce");
  13 |     //click sur le brn login
  14 |     await page.locator("#login-button").click();
  15 |     //assertion: esq reellement je suis redirgé vers la page suivante (inventort)
  16 |     await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
  17 | 
  18 |     // Prendre une capture d'écran 
  19 |     await page.screenshot({path:"login valid.png",fullPage:true});
  20 | })
  21 | 
  22 |  test("login invalid", async({page})=>{
  23 | 
  24 |     await page.goto("https://www.saucedemo.com/");
  25 | // saisir le user name
  26 |     await page.locator("#user-name").fill("standard_user");
  27 | //saisir password(je mets un faux password pour generer le login invalid)
  28 |     await page.locator("#password").fill("Alexandre");
  29 | //click sur le btn login
  30 |     await page.locator("#login-button").click();
  31 | 
  32 |     // assertion , on retient le locator et le test de l'erreur
  33 |     // expect(page.locator('[data-test="error"]') ).toContainText("Epic sadface: Username and password do not match any user in this service")
> 34 |     expect(page.locator('[data-test="error"]') ).toHaveText("Epic sadface: Username and password do not match any user in this service")
     |                                                  ^ Error: expect(locator).toHaveText(expected) failed
  35 | // await page.screenshot({path:"login invalid.png",fullPage:true}) : valable dans le cas ou invalide va fonctionner
  36 | 
  37 | 
  38 | 
  39 | 
  40 | 
  41 | // try{
  42 | //     await page.goto("https://www.saucedemo.com/");
  43 | // // saisir le user name
  44 | // await page.locator("#username").fill("standard_user");
  45 | // //saisir password(je mets un faux password pour generer le login invalid)
  46 | // await page.locator("#password").fill("Alexandre");
  47 | // //click sur le btn login
  48 | //     await page.locator("#login-button").click();
  49 | 
  50 | //     // assertion , on retient le locator et le test de l'erreur
  51 | //     // expect(page.locator('[data-test="error"]') ).toContainText("Epic sadface: Username and password do not match any user in this service")
  52 | // expect(page.locator('[data-test="error"]') ).toHaveText("Epic sadface: Username and password do not match any user in this service")
  53 | // // await page.screenshot({path:"login invalid.png",fullPage:true})
  54 | // }catch(error){
  55 | //     await page.screenshot({path:"login invalid1.png",fullPage:true})
  56 | 
  57 | // }
  58 | 
  59 | })
```