const{test,expect}= require('@playwright/test');

test("JSON API", async({request})=>{
    
    const response=await request.get('https://jsonplaceholder.typicode.com/users/2');
    expect(response.status()).toBe(200);
    
})