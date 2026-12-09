const fs=require('node:fs'),assert=require('node:assert/strict');
const s=fs.readFileSync('app/src/main/java/com/alftech/asplayer/universal/MainActivity.java','utf8');
assert.match(s,/boolean fullVideo=playerVisible&&!isTvDevice\(\);\s*if\(fullVideo\)\{\s*view\.setPadding\(0,0,0,0\);/);
assert.match(s,/updatePlaybackControlInsets\(left,right,bottom\)/);
assert.match(s,/root\.setBackgroundColor\(Color.BLACK\)/);
assert.match(s,/root\.setBackground\(browsingBackground\)/);
assert.match(s,/web\.setVisibility\(\(isLive\|\|!isTvDevice\(\)\)\?View.INVISIBLE:View.VISIBLE\)/);
assert.match(s,/applySystemBars\(false\);\s*root\.requestApplyInsets\(\);\s*if\(web!=null\)web\.setVisibility\(View.VISIBLE\)/);
console.log('PASS: fullscreen source invariants (device rendering still requires manual verification)');
