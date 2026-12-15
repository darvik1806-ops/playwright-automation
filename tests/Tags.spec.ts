    import { test} from '@playwright/test';


    test('test one @smoke',async({page})=>{
await page.goto('www.example.com')
await page.waitForTimeout(5000);

    }
)

test('test two @regression',async({page})=>{

await page.goto('www.example.com')
await page.waitForTimeout(5000);

    }
)


   
