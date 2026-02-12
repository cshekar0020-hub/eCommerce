export class LoginPage{
 
    constructor(page){
        this.page = page
        this.loginEmail = page.locator('//input[@data-qa="login-email"]')
        this.loginPass = page.locator('//input[@name="password"]')
        this.errorMsg = page.locator('//*[@id="form"]//p')
        this.loginbtn = page.locator('//button[@data-qa="login-button"]')
    }

    
}