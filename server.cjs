const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const {randomBytes}=require('node:crypto');
const {createConnector}=require('./connector.cjs');
function createServer({connector=createConnector(),port=4173}={}) {
 const csrf=randomBytes(32).toString('hex');
 const allowed=new Set(['index.html','app.js','connect.js','style.css','connect.css','seed.js','demo.js','polish.js','design.css','vendor/icons.js','vendor/marked.js']);
 const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8'};
 const json=(res,status,data)=>{res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(JSON.stringify(data));};
 return http.createServer(async(req,res)=>{
  const permittedHosts=[`127.0.0.1:${port}`,`localhost:${port}`];
  if(!permittedHosts.includes(req.headers.host))return json(res,403,{error:'不允许的 Host'});
  if(req.headers.origin&&!permittedHosts.some(h=>req.headers.origin==='http://'+h))return json(res,403,{error:'不允许的来源'});
  if(req.headers['sec-fetch-site']==='cross-site')return json(res,403,{error:'拒绝跨站请求'});
  let url,name;try{url=new URL(req.url,'http://'+req.headers.host);name=decodeURIComponent(url.pathname).slice(1)||'index.html';}catch{return json(res,400,{error:'地址无效'});}
  if(url.pathname==='/api/session'&&req.method==='GET')return json(res,200,{csrf,version:2});
  if(url.pathname.startsWith('/api/')){
   if(req.headers['x-study-session']!==csrf)return json(res,403,{error:'本地会话失效，请刷新连接页'});
   try{let body={};if(req.method==='POST'){
    if(!req.headers['content-type']?.startsWith('application/json'))return json(res,415,{error:'需要 JSON 请求'});
    const chunks=[];let size=0;for await(const c of req){size+=c.length;if(size>1024*1024)throw Object.assign(new Error('请求过大'),{status:413});chunks.push(c);}try{body=JSON.parse(Buffer.concat(chunks).toString()||'{}');}catch{throw Object.assign(new Error('JSON 格式错误'),{status:400});}
    if(!body||Array.isArray(body)||typeof body!=='object')throw Object.assign(new Error('请求格式错误'),{status:400});
   }const result=await connector.handle(req.method,url,body);return json(res,200,result);
   }catch(e){return json(res,e.status||500,{error:connector.redact(e.message)});}
  }
  if(!['GET','HEAD'].includes(req.method))return json(res,405,{error:'不支持此方法'});
  if(!allowed.has(name))return json(res,404,{error:'Not found'});
  fs.readFile(path.join(__dirname,name),(err,data)=>{if(err)return json(res,500,{error:'Read error'});res.writeHead(200,{'Content-Type':types[path.extname(name)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'"});res.end(req.method==='HEAD'?undefined:data);});
 });
}
if(require.main===module)createServer().listen(4173,'127.0.0.1',()=>console.log('拾知 Canvas + AI：http://127.0.0.1:4173/#connect'));
module.exports={createServer};
