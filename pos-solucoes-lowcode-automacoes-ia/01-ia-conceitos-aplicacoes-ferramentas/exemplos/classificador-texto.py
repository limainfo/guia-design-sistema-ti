"""Simulação de triagem por REGRAS (não é machine learning).

Usa palavras-chave para mostrar limitações de uma automação determinística.
Para executar: python exemplos/classificador-texto.py
"""
import re
import unicodedata

REGRAS = {
    "reimpressao": {"reimprimir", "segunda via", "reimpressao"},
    "consulta": {"consultar", "consulta", "andamento"},
    "suporte": {"erro", "falha", "problema"},
}


def normalizar(texto: str) -> str:
    """Converte para minúsculas, retira acentos e normaliza espaços."""
    texto = unicodedata.normalize("NFKD", texto.casefold())
    texto = "".join(c for c in texto if not unicodedata.combining(c))
    return re.sub(r"\s+", " ", texto).strip()


def classificar(texto: str) -> tuple[str, bool]:
    normalizado = normalizar(texto)
    correspondencias = [
        categoria for categoria, expressoes in REGRAS.items()
        if any(re.search(r"(?<!\w)" + re.escape(expr) + r"(?!\w)", normalizado)
               for expr in expressoes)
    ]
    if len(correspondencias) == 1:
        return correspondencias[0], False
    return "indefinida", True


if __name__ == "__main__":
    exemplos = [
        "Preciso reimprimir o documento.",
        "Gostaria de consultar o andamento.",
        "O sistema informa erro ao consultar.",
        "Bom dia, tenho uma dúvida.",
    ]
    for exemplo in exemplos:
        categoria, revisao = classificar(exemplo)
        print(f"{exemplo!r} -> {categoria}, revisão={revisao}")
    assert classificar("Solicito a segunda via")[0] == "reimpressao"
    assert classificar("Falha ao consultar")[1] is True
    print("Testes básicos: OK")
