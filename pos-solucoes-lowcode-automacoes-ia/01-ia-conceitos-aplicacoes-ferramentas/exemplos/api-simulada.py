"""API didática de triagem por REGRAS, apenas para localhost.

Executar: python exemplos/api-simulada.py
Não expor este servidor à internet; não há autenticação, TLS ou rate limit.
"""
import json
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import importlib.util

# Carrega o exemplo local sem exigir instalações de pacotes.
caminho = Path(__file__).with_name("classificador-texto.py")
spec = importlib.util.spec_from_file_location("classificador_texto_demo", caminho)
modulo = importlib.util.module_from_spec(spec)
assert spec and spec.loader
spec.loader.exec_module(modulo)


class ApiHandler(BaseHTTPRequestHandler):
    def responder(self, status: int, dados: dict) -> None:
        corpo = json.dumps(dados, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(corpo)))
        self.end_headers()
        self.wfile.write(corpo)

    def do_POST(self) -> None:
        if self.path != "/analisar":
            return self.responder(404, {"erro": "Rota não encontrada"})
        try:
            tamanho = int(self.headers.get("Content-Length", "0"))
        except ValueError:
            return self.responder(400, {"erro": "Content-Length inválido"})
        if not 0 < tamanho <= 4096:
            return self.responder(400, {"erro": "Tamanho inválido ou excedido"})
        try:
            dados = json.loads(self.rfile.read(tamanho).decode("utf-8"))
        except (UnicodeError, json.JSONDecodeError):
            return self.responder(400, {"erro": "JSON inválido"})
        if not isinstance(dados, dict) or not isinstance(dados.get("texto"), str):
            return self.responder(400, {"erro": "Campo texto deve ser string"})
        texto = dados["texto"].strip()
        if not 1 <= len(texto) <= 1000:
            return self.responder(400, {"erro": "Texto vazio ou muito grande"})
        categoria, revisao = modulo.classificar(texto)
        return self.responder(200, {
            "categoria_sugerida": categoria,
            "confianca": 1.0 if not revisao else 0.0,
            "revisao_humana": revisao,
            "modelo_versao": "regras-demo-v1",
            "aviso": "Pontuação demonstrativa; NÃO é uma probabilidade calibrada",
        })

    def do_GET(self) -> None:
        return self.responder(404, {"erro": "Rota não encontrada"})


if __name__ == "__main__":
    servidor = ThreadingHTTPServer(("127.0.0.1", 8765), ApiHandler)
    print("Servidor didático em http://127.0.0.1:8765/analisar")
    try:
        servidor.serve_forever()
    except KeyboardInterrupt:
        print("\nEncerrando servidor.")
    finally:
        servidor.server_close()
