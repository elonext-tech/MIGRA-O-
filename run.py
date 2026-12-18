from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
import threading,runpy
class H(SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=ThreadingHTTPServer(('127.0.0.1',8741),H)
threading.Thread(target=s.serve_forever,daemon=True).start()
try:runpy.run_path('teste_leitura.py');runpy.run_path('teste_idiomas.py');runpy.run_path('teste_vitem.py');runpy.run_path('testar.py');runpy.run_path('extras.py');runpy.run_path('regressao.py');runpy.run_path('teste_revisao.py')
finally:s.shutdown()
