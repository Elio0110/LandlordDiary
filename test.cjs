const code=require('fs').readFileSync('房东日记.html','utf8').split('<script>')[1].split('</script>')[0]
const ui={}, document={getElementById:id=>ui[id]??={}}
eval(code+`
console.log(best,count,score(origin))
pick(6);move(2);if(p[6]!==2)throw Error();back()
pick(0);pick(7);if(p[0]!==0)throw Error();reset()
pick(1);pick(4);if(score(p).cost!==600)throw Error()
finish();console.log(ui.msg.textContent)`)
