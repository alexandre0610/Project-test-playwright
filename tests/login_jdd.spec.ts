import {test, expect} from "@playwright/test"
import{loginpom} from "../pages/loginpom.page.ts"
import fs from 'fs'; // file systeme pour lire le fichier
import {parse} from 'csv-parse/sync'; // importer un parseur pour convertir le csv en  objet java script
import path  from "path";

let lp : loginpom ;//recuperer instance de pom login ( utuliser ma class)


// lecture du fichier csv et le transformer en tableau d'object :
//parse c'est pour pour transformer en objet java script
const users=parse(fs.readFileSync(path.join(__dirname,'data/jdd.csv')),{
    columns:true,
    skip_empty_lines:true
})


test("login with jdd", async({page})=>{
    for(const user of users!){
        lp = new loginpom(page);
        await page.goto("https://www.saucedemo.com/")
        await lp.saisirUsername(user!.username);
        await lp.saisirPassword(user!.password);
        await lp.clickLogin();

        if (user!.result=="success"){
            await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html")
        }
        else{

             const erreurMSg = await lp.getMessError();
                expect(erreurMSg).toBeVisible();
            
        }
    }
    


})