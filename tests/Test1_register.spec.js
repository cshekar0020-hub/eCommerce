import { test, expect } from '@playwright/test'
import { SignupPageMethods } from '../Pages/SignupPageMethods'
import { userDetails } from '../test-data/data'


test.describe('Signup Page Scenarios @Regression', () => {

test.beforeEach(async({page}) =>{
    const newUser = new SignupPageMethods(page, userDetails)
     await newUser.goto()

})
test.afterEach(async({page})=>{
    console.log("Test run was completed ,check out the report ")
})

    test.describe('Create User', () => {


        test('Signup a new user @Create', async ({ page }) => {
            const newUser = new SignupPageMethods(page, userDetails)
            await newUser.NewSignup()
            await newUser.verifySignupPage()
            await newUser.EnterDetails()
            await newUser.createAccount()
        }
        )
    })

    test.describe('Delete User', () => {
        test("Signup a new user and delete  @Delete ", async ({ page }) => {
            const newUser = new SignupPageMethods(page, userDetails)
            await newUser.NewSignup()
            await newUser.verifySignupPage()
            await newUser.EnterDetails()
            await newUser.createAccount()
            await newUser.deleteAccount()
            await newUser.homepage()
        }
        )

    }
    )

})

