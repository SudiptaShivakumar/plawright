import {test,expect} from '@playwright/test';

//fixture-global variables

test('title_1',async ({page})=>{
await page.goto("https://leetcode.com/problemset/")    
})