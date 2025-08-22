# ⚔️ Jogo dos Heróis — Desafio DIO

Projeto front‑end em **HTML, CSS e JavaScript** que implementa a classe `Heroi` e o método `atacar()` conforme o desafio da DIO.

## 🚀 Funcionalidades
- Classe `Heroi` com propriedades: nome, idade, tipo.
- Método `atacar()` retorna o ataque conforme o tipo (mago, guerreiro, monge, ninja).
- Interface moderna com **labels flutuantes**, **animações**, **efeito de faíscas** e **áudio de batalha**.
- Dark/Light automático e responsivo.

## 🗂 Estrutura
```
.
├─ assets/
│  └─ battle.mp3        # áudio do ataque
├─ index.html           # estrutura e lógica
├─ style.css            # estilos e animações
└─ README.md
```

## ▶️ Como Rodar
1. Clone ou baixe o repositório.
2. Abra `index.html` no navegador **ou** use um servidor local:
   ```bash
   npx serve .
   ```

## 🕹 Uso
1. Digite nome e idade.
2. Escolha a classe.
3. Clique em **Atacar** → veja mensagem, faíscas e ouça o áudio.

## 🛠 Personalização
- Troque o som em `assets/battle.mp3`.
- Ajuste cores em `style.css` nas variáveis `--accent1/2/3`.
- Adicione novas classes no `<select>` e no `switch` do método `atacar()`.

## 📄 Licença
Projeto sob licença MIT — use e modifique livremente.
