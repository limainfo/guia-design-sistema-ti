"""Demonstração didática de k-NN (classificação), sem dependências externas.

Os dados são artificiais e NÃO se destinam a uso em decisões reais.
Para executar: python exemplos/knn-simples.py
"""
from math import dist
from collections import Counter

# Características fictícias: [frequência mensal, quantidade de itens por pedido]
DADOS = [
    ((1.0, 1.0), "esporadico"),
    ((2.0, 1.0), "esporadico"),
    ((1.5, 2.0), "esporadico"),
    ((7.0, 7.0), "frequente"),
    ((8.0, 7.0), "frequente"),
    ((7.0, 8.0), "frequente"),
]


def classificar_knn(amostra: tuple[float, float], k: int = 3) -> str:
    """Retorna o rótulo mais comum entre os k exemplos mais próximos."""
    if not 1 <= k <= len(DADOS):
        raise ValueError("k deve estar entre 1 e o número de exemplos")
    vizinhos = sorted(DADOS, key=lambda item: dist(item[0], amostra))[:k]
    contagens = Counter(rotulo for _, rotulo in vizinhos)
    return contagens.most_common(1)[0][0]


def main() -> None:
    for amostra in [(1.0, 1.5), (7.5, 8.0), (5.0, 5.0)]:
        print(f"amostra={amostra} -> classe={classificar_knn(amostra)}")
    assert classificar_knn((1.0, 1.5)) == "esporadico"
    assert classificar_knn((7.5, 8.0)) == "frequente"
    print("Testes básicos: OK")


if __name__ == "__main__":
    main()
