import path, { join } from 'path'
// console.log(path.basename('c://nodejs\\app/html'));
// console.log(path.basename('c://nodejs//app.js', '.js'))
// console.log(path.dirname('c://nodejs\\app/html')); //cut the last path return ==>c://nodejs\\app/ 
// console.log(path.extname('c://nodejs\\app.html')) // catch the last extension retrun =>.html

// console.log(path.join('/foo', 'bar', 'baz/asdf', 'quux'));  // Returns: '/foo/bar/baz/asdf/auux'
// console.log(path.join('/foo', 'bar', 'baz/asdf', 'quux', '..'));  // Returns: '/foo/bar/baz/asdf'
// console.log(path.join('/foo', 'bar', 'baz/asdf', 'quux', '..', '..'));  // Returns: '/foo/bar/baz/'


console.log(path.parse('C:\\path\\dir\\file.txt'));
// Returns:
// { root: 'C:\\',
//   dir: 'C:\\path\\dir',
//   base: 'file.txt',
//   ext: '.txt',
//   name: 'file' })