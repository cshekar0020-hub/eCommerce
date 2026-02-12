import{LoginPage} from '../Pages/LoginPage'
import { userDetails } from '../test-data/data' 
import { SignupPage, signupPage} from '../Pages/SignupPage'


export class LoginPageMethods{

    constructor(page){
               
        this.page = page
        this.loginPage = new LoginPage(page)
        this.signupPage = new SignupPage(page)
        this.userDetails = userDetails 
}


    async loginUser(){
        await this.signupPage.suplgnbtn.click()
        await this.loginPage.loginEmail.fill(userDetails.email)
        await this.loginPage.loginPass.fill(userDetails.password)
        await this.loginPage.loginbtn.click()
    }

}
