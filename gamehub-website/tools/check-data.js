var fs = require('fs');
var data = fs.readFileSync('js/data.js', 'utf8');

// Find the error using Node's parser with better error reporting
try {
  new Function(data);
  console.log('OK');
} catch(e) {
  console.log('Error:', e.message);
  // Try to find the problematic area
  var lines = data.split('\n');
  console.log('Total lines:', lines.length);

  // Check for obvious issues
  for (var i = 0; i < lines.length; i++) {
    var line = lines[i];
    // Check for trailing comma before closing brace
    if (line.trim() === '},' && i > 0) {
      var prev = lines[i-1].trim();
      if (prev.endsWith(',')) {
        console.log('Suspicious trailing comma at line', i, ':', prev.substring(0, 80));
      }
    }
    // Check for double commas
    if (line.indexOf(',,') >= 0) {
      console.log('Double comma at line', i+1, ':', line.trim().substring(0, 100));
    }
    // Check for missing comma between fields
    if (line.indexOf('" "') >= 0) {
      console.log('Missing comma at line', i+1);
    }
  }

  // Use Function constructor on first half vs second half to narrow down
  var mid = Math.floor(lines.length / 2);
  for (var attempt = 0; attempt < 3; attempt++) {
    var start = attempt * Math.floor(lines.length / 3);
    var end = Math.min((attempt + 1) * Math.floor(lines.length / 3), lines.length);
    var chunk = lines.slice(start, end).join('\n');
    // Wrap in variable declaration
    var testCode = 'var test = [' + chunk + '];';
    try {
      new Function(testCode);
      console.log('Chunk ' + (start+1) + '-' + end + ' OK');
    } catch(e2) {
      console.log('Chunk ' + (start+1) + '-' + end + ' FAILS:', e2.message);
    }
  }
}
