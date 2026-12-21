const assert=require('node:assert/strict'),fs=require('node:fs')
const html=fs.readFileSync(__dirname+'/index.html','utf8')
const {board,recommend}=Function(html.split('<script id="model">')[1].split('</script>')[0]+';return {board,recommend}')()
assert.equal(recommend([92,57,42]).decision,'Data analytics')
assert.equal(recommend([78,78,72]).decision,'Compare two paths')
assert.equal(recommend([56,48,96]).decision,'Product design')
assert.equal(recommend([40,35,37]).decision,'Explore first')
assert.equal(recommend([55,55,55]).decision,'Compare two paths')
assert.equal(recommend([30,100,28]).decision,'Web development')
assert.throws(()=>recommend([50,-1,100]))
assert.throws(()=>board(['blank']))
for(let n=0;n<729;n++){
 const a=Array.from({length:6},(_,i)=>['correct','wrong','blank'][Math.floor(n/3**i)%3])
 const b=board(a)
 assert.equal(b.score,a.filter(x=>x==='correct').length)
 assert.equal(b.blank,a.filter(x=>x==='blank').length)
 assert.equal(b.wrong+b.blank+b.score,6)
 assert.ok(!('decision' in b))
 for(const [i,row] of b.rows.entries()){
  if(i)assert.ok(row.marks<=b.rows[i-1].marks)
  assert.equal(row.rank,1+b.rows.findIndex(x=>x.marks===row.marks))
 }
}
console.log('Passed 8 focused checks and all 729 exam response patterns.')
