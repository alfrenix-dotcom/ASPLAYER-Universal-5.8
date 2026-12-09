const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const js=fs.readFileSync('app/src/main/assets/features-5.9.3.js','utf8');
const html=fs.readFileSync('app/src/main/assets/index.html','utf8');
const java=fs.readFileSync('app/src/main/java/com/alftech/asplayer/universal/MainActivity.java','utf8');
const fn=js.match(/function installedVersionLabel\(\)\{[\s\S]*?\n \}/)[0];
for(const n of ['6.0.16','6.1.0','7.2.3','']){
 const result=vm.runInNewContext(fn+';installedVersionLabel()', {bridge:{getAppVersion:()=>n}});
 assert.equal(result,'ASPLAYER Universal'+(n?' '+n:'')+' · LibVLC / Media3 · Alftech Solutions');
}
assert.equal(vm.runInNewContext(fn+';installedVersionLabel()', {bridge:{getAppVersion(){throw Error('unavailable')}}}),'ASPLAYER Universal · LibVLC / Media3 · Alftech Solutions');
assert.match(html,/id="asplayer-about-version"/);
assert.match(js,/aboutVersion\.textContent=installedVersionLabel\(\)/);
assert.match(java,/getPackageManager\(\)\.getPackageInfo\(getPackageName\(\), 0\)\.versionName/);
assert.ok(!js.includes('ASPLAYER Universal 6.0.12'));
console.log('PASS: version labels derive from installed Android package; no stale fallback');
