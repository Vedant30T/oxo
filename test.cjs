const assert = require('node:assert/strict');
const script = require('node:fs').readFileSync(__dirname+'/index.html','utf8').split('<script>')[1].split('</script>')[0];
const {choose,win,free}=Function(script.split('const mark=')[0]+'return {choose,win,free}')();
let games=0;
function visit(b){
  if(win(b)||!free(b).length){games++;return}
  for(const i of free(b)){
    const next=b.slice();next[i]='X';
    assert(!win(next),'Expert allowed an X win');
    if(!free(next).length){games++;continue}
    for(const level of ['Easy','Medium','Expert'])assert(free(next).includes(choose(next,level)));
    next[choose(next,'Expert')]='O';
    visit(next);
  }
}
visit(Array(9).fill(0));
assert.equal(choose(['X','X',0,0,'O',0,0,0,0],'Medium'),2);
console.log(games,'expert paths checked');
