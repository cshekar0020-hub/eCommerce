import { SignupPage } from '../Pages/SignupPage'
import { expect } from '@playwright/test'
import { userDetails } from '../test-data/data'

export class SignupPageMethods {


    constructor(page) {
        this.page = page
        this.signupPage = new SignupPage(page)
        this.userDetails = userDetails

    }


    async goto() {

        await this.page.goto('https://automationexercise.com/')

    }



    async NewSignup() {

        await this.signupPage.suplgnbtn.click()
        await this.signupPage.signupName.click()
        await this.signupPage.signupName.fill(userDetails.username)
        await this.signupPage.signupEmail.click()
        await this.signupPage.signupEmail.fill(userDetails.email)
        await this.signupPage.signupbtn.click()

    }

    async verifySignupPage() {
        expect(this.page.locator('text=Enter Account Information')).toBeVisible()

    }

    async EnterDetails() {
        await this.signupPage.Mr.check()
        //await expect(this.signupPage.signupName).toHaveAttribute(userDetails.username)
        //await expect(this.signupPage.signupEmail).toHaveAttribute(userDetails.email)
        await this.signupPage.password.fill(userDetails.password)

        await this.signupPage.days.selectOption(userDetails.dob.day)
        await this.signupPage.month.selectOption(userDetails.dob.month)
        await this.signupPage.year.selectOption(userDetails.dob.year)

        await this.signupPage.one.check()
        await this.signupPage.two.check()
        await this.signupPage.fname.fill(userDetails.firstName)
        await this.signupPage.lname.fill(userDetails.lastName)

        await this.signupPage.company.fill(userDetails.company)
        await this.signupPage.address1.fill(userDetails.address.street)
        await this.signupPage.address2.fill(userDetails.address.apartment)
        await this.signupPage.country.selectOption(userDetails.address.country)
        await this.signupPage.state.fill(userDetails.address.state)
        await this.signupPage.city.fill(userDetails.address.city)
        await this.signupPage.zipcode.fill(userDetails.address.zipcode)
        await this.signupPage.mobileNo.fill(userDetails.phone)

    }

    async  createAccount() {
        await this.signupPage.createAccbtn.click()
        await expect(this.page.locator("//b[text()='Account Created!']")).toBeVisible
        await expect(this.page.locator("//p[text()='Congratulations! Your new account has been successfully created!']")).toBeVisible
        await expect(this.page.locator("//p[text()='You can now take advantage of member privileges to enhance your online shopping experience with us.']")).toBeVisible
        await this.signupPage.continue.click()
    }


    async deleteAccount() {
    
        await this.page.getByRole('link', { name: ' Delete Account' }).click();
        await expect(this.page.locator("//b")).toHaveText('Account Deleted!')
        await expect(this.page.locator("//*[@id='form']//p[1]")).toHaveText('Your account has been permanently deleted!')
        await expect(this.page.locator("//*[@id='form']//p[2]")).toHaveText('You can create new account to take advantage of member privileges to enhance your online shopping experience with us.')
        await this.signupPage.continue.click()
    }
  
    async homepage()
   {
     await expect(this.page.getByRole('link', { name: 'Website for automation' })).toBeVisible;
   } 

   async logout(){

    await this.page.getByRole('link', { name: ' Logout' }).click();
    await expect(this.page).toHaveURL('https://automationexercise.com/login')

   }
}


