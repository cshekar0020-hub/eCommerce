export class SignupPage {
    
    constructor(page) {
        this.page = page
        this.signupName = page.locator('//input[@name="name"]')
        this.signupEmail = page.locator('//input[@data-qa="signup-email"]')
        this.subscribe_email = page.locator('//*[@id="susbscribe_email"]')
        this.signupbtn = page.locator('//button[text()="Signup"]')
        this.suplgnbtn = page.locator('//a[text()=" Signup / Login"]')
        //Continue
        this.continue = page.locator('//a[text()="Continue"]')
        //Radio button
        this.Mr = page.locator('//*[@id="id_gender1"]')
        this.Mrs = page.locator('//*[@id="id_gender2"]')
        //Personal details. 
        this.password = page.locator('//*[@id="password"]')
        this.company = page.locator('//*[@id="company"]')
        this.fname = page.locator('//*[@id="first_name"]')
        this.lname =page.locator('//*[@id="last_name"]')
 
        //Date of birth
        this.days = page.locator('#days')
        this.month = page.locator('#months')
        this.year = page.locator('#years')
        //checkbox
        this.one = page.locator('//*[@id="newsletter"]')
        this.two = page.locator('//*[@id="optin"]')
        //Address
        this.address1 = page.locator('//*[@id="address1"]')
        this.address2 = page.locator('//*[@id="address2"]')
        this.country = page.locator('//*[@id="country"]')
        this.state = page.locator('//*[@id="state"]')
        this.city = page.locator('//*[@id="city"]')
        this.zipcode = page.locator('//*[@id="zipcode"]')
        this.mobileNo = page.locator('//*[@id="mobile_number"]')
        //Create Button 
        this.createAccbtn = page.locator("//button[text()='Create Account']")

    }
    }


