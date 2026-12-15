    import { test} from '@playwright/test';


    test.beforeAll(async()=>{


        console.log('before all')
    })


    
    test.beforeEach(async()=>{


        console.log('before each')
    })

    test('test one',async({page})=>{

console.log('test one executed')

    }
)

test('test two',async({page})=>{

console.log('test two executed')

    }
)


    test.afterAll(async()=>{


        console.log('after all')
    })


    
    test.afterEach(async()=>{


        console.log('after each')
    })
