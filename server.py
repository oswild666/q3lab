from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
os.chdir(Path(__file__).resolve().parent)
class Handler(SimpleHTTPRequestHandler):
    extensions_map = {**SimpleHTTPRequestHandler.extensions_map, '.js':'application/javascript', '.mjs':'application/javascript', '.wasm':'application/wasm'}
    def end_headers(self):
        self.send_header('Cache-Control','no-store, no-cache, must-revalidate')
        super().end_headers()
    def send_head(self):
        for key in ('If-Modified-Since','If-None-Match'):
            if key in self.headers: del self.headers[key]
        return super().send_head()
if __name__ == '__main__':
    print('Q3Lab: http://127.0.0.1:8081', flush=True)
    ThreadingHTTPServer(('127.0.0.1',8081),Handler).serve_forever()
