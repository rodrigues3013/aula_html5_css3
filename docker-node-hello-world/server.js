
var http = require('http');
var fs = require('fs');
var path = require('path');

var port = 4000;

var server = http.createServer(function (request, response) {
  let filePath = '/src' + request.url;
  if (request.url === '/' || request.url === '/Page/' || request.url === '/index.html') {
    filePath = '/src/Page/index.html';
  }

  // Obter a extensão do arquivo
  var extname = String(path.extname(filePath)).toLowerCase();
  var mimeTypes = {
    '.html': 'text/html; charset=utf-8',
    '.js': 'text/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.jpg': 'image/jpg',
    '.jpeg': 'image/jpeg',
    '.gif': 'image/gif',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon'
  };

  var contentType = mimeTypes[extname] || 'application/octet-stream';

  fs.readFile(filePath, function(error, content) {
    if (error) {
      if(error.code == 'ENOENT'){
        response.writeHead(404, { 'Content-Type': 'text/plain' });
        response.end('Arquivo não encontrado.');
      }
      else {
        response.writeHead(500, { 'Content-Type': 'text/plain' });
        response.end('Erro interno do servidor.');
      }
    }
    else {
      response.writeHead(200, { 'Content-Type': contentType });
      response.end(content, 'utf-8');
    }
  });
});

server.listen(port, function () {
  console.log('Server running at http://localhost:' + port);
});