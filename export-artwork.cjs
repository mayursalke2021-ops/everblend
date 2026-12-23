// Export the store's vector mockups with the actual wordmark embedded.
const fs = require('node:fs');
const path = require('node:path');
const plugin=path.join(__dirname,'motion-studio');
const output=path.join(__dirname,'EverBlend-artwork');
const logo='data:image/png;base64,'+fs.readFileSync(path.join(plugin,'everblend.png')).toString('base64');
const render=require('./motion-studio/studio.js');
fs.mkdirSync(output,{recursive:true});
['banana','chocolate-banana','banana-peanut-protein','banana-coffee'].forEach((key,i)=>{
  const svg=render(i,logo).replace('<svg ','<svg width="960" height="1368" ');
  fs.writeFileSync(path.join(output,key+'.svg'),svg);
});