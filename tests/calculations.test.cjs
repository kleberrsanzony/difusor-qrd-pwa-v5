const {test}=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const source=fs.readFileSync(require('node:path').join(__dirname,'../app.js'),'utf8');
const end=source.indexOf('function changeUnit(');
assert.ok(end>0);
const {ceilReserve,binPack,quadratic1D,quadratic2D}=vm.runInNewContext(source.slice(0,end)+'\n;({ceilReserve,binPack,quadratic1D,quadratic2D})');
test('integer reserve percentages',()=>{
 for(let q=0;q<=500;q++)for(let p=0;p<=50;p++)assert.equal(ceilReserve(q,p),q+Math.floor((q*p+99)/100));
});
test('oversized pieces and invalid kerf rejected',()=>{
 assert.throws(()=>binPack([11],10,0),/Invalid cutting/);
 assert.throws(()=>binPack([10],10,0.1),/Invalid cutting/);
 assert.throws(()=>binPack([1],10,-1),/Invalid cutting/);
});
test('packing preserves pieces and stock limits',()=>{
 const lengths=[8,7,4,3,2,1];
 const bars=binPack(lengths,10,0.2);
 assert.equal(JSON.stringify(bars.flatMap(b=>b.pieces).sort((a,b)=>a-b)),JSON.stringify([...lengths].sort((a,b)=>a-b)));
 for(const b of bars)assert.ok(b.used<=10+1e-9);
});
test('quadratic sequences',()=>{
 assert.equal(JSON.stringify(quadratic1D(5)),'[0,1,4,4,1]');
 assert.equal(quadratic2D(5)[2][1],0);
});
