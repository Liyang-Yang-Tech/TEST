var fs=require('fs');
var d=fs.readFileSync('detail.html','utf8');

// Find the broken related card rendering and fix it
var broken = "return '<article class=\"related-card\" data-gid=\"'+g.id+'\"><div class=\"rc-visual\" style=\"'+rbg+';\">'+";
var fixed = "return '<article class=\"related-card\" data-gid=\"'+g.id+'\"><div class=\"rc-visual\" style=\"'+rbg+';\"></div><div class=\"rc-body\"><div class=\"rc-title\">'+g.title+'</div>'+";

// The broken line has "+ at end but next line starts with </div>
d = d.replace(broken, fixed);
// Remove the orphaned </div> line
d = d.replace("\n\t    </div><div class=\"rc-body\"><div class=\"rc-title\">'+g.title+'</div>'+\n", "\n");

fs.writeFileSync('detail.html',d);
console.log('Fixed');
