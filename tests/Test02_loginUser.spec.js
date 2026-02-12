import { test, expect } from '@playwright/test'
import { userDetails } from '../test-data/data'
import { LoginPageMethods } from '../Pages/LoginPageMethods'
import { SignupPageMethods } from '../Pages/SignupPageMethods'
import { LoginPage } from '../Pages/LoginPage'
let lUser
let newUser
// Hooks,Tags,Intializing methods using beforeEach to reduce test level declarations.

test.describe('LoginUser Module @Smoke', () => {


    test.beforeEach(async ({ page }) => {
        newUser = new SignupPageMethods(page, userDetails)
        lUser = new LoginPageMethods(page, userDetails)
        await newUser.goto()
    })

    test.describe('login positive flows', () => {
        test("Login user succesfully ", async () => {

            await lUser.loginUser()
        })


        test("Login and logout", async () => {

            await lUser.loginUser()
            await newUser.logout()
        })
    })

    test.describe('Login Negativeflow', () => {

        test("Login user not successfully", async ({ page }) => {
            const err = new LoginPage(page)


            await lUser.loginUser()
            await expect(err.errorMsg).toContainText(userDetails.errorMessages.loginError)
        })
    })


})

