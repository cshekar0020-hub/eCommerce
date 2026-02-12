import {test as base} from '@playwright/test'
import { userDetails } from "../test-data/data"
import { SignupPageMethods } from "./SignupPageMethods"


export const test = base.extend({
  osign: async({page,use}) => {
    await use(new SignupPageMethods(page,userDetails))
  }
})
