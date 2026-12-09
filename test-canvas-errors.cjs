const assert=require('node:assert/strict');
const {createConnector}=require('./connector.cjs');
async function check(response,pattern){const conn=createConnector({transport:async()=>response});await conn.handle('POST',new URL('http://local/api/config'),{canvasBase:'https://canvas.example.edu',canvasToken:'example-not-real'});await assert.rejects(conn.handle('GET',new URL('http://local/api/courses'),{}),pattern);}
(async()=>{
 await check({status:403,headers:{'content-type':'text/html',server:'CloudFront'},body:Buffer.from('<html><title>Not Authorized</title></html>')},/网关拒绝/);
 await check({status:403,headers:{'content-type':'application/json'},body:Buffer.from('{"errors":[{"message":"unauthorized"}]}')},/API 拒绝此操作/);
 await check({status:401,headers:{'content-type':'application/json'},body:Buffer.from('{}')},/授权无效或已过期/);
 console.log('PASS: gateway HTML 403, Canvas JSON 403, and invalid-token 401 are distinct.');
})().catch(e=>{console.error(e);process.exit(1)});
