    import { test} from '@playwright/test';

test.describe('Login Module',()=>{
    
    test.only('login valid',async({page})=>{

console.log('Valid login')

    }
)

test('Invalid login',async({page})=>{

console.log('Invalid login')

    }
)

  test.skip('test skip',async({page})=>{

console.log('skip test')

    }
)

  test('expected Failure',async({page})=>{
    test.fail()


console.log('skip failed')

    }
)


  test('expected slow',async({page})=>{
    test.slow()
console.log('test slow')
await page.goto('https://example.com')

    }
)
})

   
