const fs=require('node:fs'),assert=require('node:assert/strict'),vm=require('node:vm');
const js=fs.readFileSync('app/src/main/assets/app.js','utf8');
const html=fs.readFileSync('app/src/main/assets/index.html','utf8');
const java=fs.readFileSync('app/src/main/java/com/alftech/asplayer/universal/MainActivity.java','utf8');
const migrate=js.match(/if\(settings\.fillDefault6018!==true\)\{[^\n]+?store\(SETTINGS_KEY,settings\)\}/)[0];
for(const [cfg,expected] of [[{},'cover'],[{aspect:'contain',fitDefault5925:true},'cover'],[{aspect:'cover'},'cover'],[{aspect:'fill'},'fill'],[{aspect:'contain',fillDefault6018:true},'contain']]){
 const result=vm.runInNewContext(migrate+';settings',{settings:{...cfg,language:'es'},SETTINGS_KEY:'settings',store(){}});
 assert.equal(result.aspect,expected);assert.equal(result.language,'es');
 assert.equal(result.fillDefault6018,true);
}
assert.match(html,/<option value="cover" data-i18n="fill" selected>/);
assert.match(java,/pictureMode="cover", audioLanguage/);
console.log('PASS: Fill default migration and preference preservation');
