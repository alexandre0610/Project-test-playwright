# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: login_jdd.spec.ts >> login with jdd
- Location: tests\login_jdd.spec.ts:18:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: locator('[data-test="error"]')
Expected: visible
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for locator('[data-test="error"]')
    - waiting for" https://www.saucedemo.com/" navigation to finish...
    - navigated to "https://www.saucedemo.com/"
    - waiting for navigation to finish...
    - navigated to "https://www.saucedemo.com/"

```

# Test source

```ts
  1  | import {test, expect} from "@playwright/test"
  2  | import{loginpom} from "../pages/loginpom.page.ts"
  3  | import fs from 'fs'; // file systeme pour lire le fichier
  4  | import {parse} from 'csv-parse/sync'; // importer un parseur pour convertir le csv en  objet java script
  5  | import path  from "path";
  6  | 
  7  | let lp : loginpom ;//recuperer instance de pom login ( utuliser ma class)
  8  | 
  9  | 
  10 | // lecture du fichier csv et le transformer en tableau d'object :
  11 | //parse c'est pour pour transformer en objet java script
  12 | const users=parse(fs.readFileSync(path.join(__dirname,'data/jdd.csv')),{
  13 |     columns:true,
  14 |     skip_empty_lines:true
  15 | })
  16 | 
  17 | 
  18 | test("login with jdd", async({page})=>{
  19 |     for(const user of users!){
  20 |         lp = new loginpom(page);
  21 |         await page.goto("https://www.saucedemo.com/")
  22 |         await lp.saisirUsername(user!.username);
  23 |         await lp.saisirPassword(user!.password);
  24 |         await lp.clickLogin();
  25 | 
  26 |         if (user!.result=="success"){
  27 |             await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
  28 |         }
  29 |         else{
  30 | 
  31 |              const erreurMSg = await lp.getMessError();
> 32 |                 expect(erreurMSg).toBeVisible();
     |                                   ^ Error: expect(locator).toBeVisible() failed
  33 |             
  34 |         }
  35 |     }
  36 |     
  37 | 
  38 | 
  39 | })
```