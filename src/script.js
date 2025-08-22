    class Heroi {
      constructor(nome, idade, tipo) {
        this.nome = nome;
        this.idade = idade;
        this.tipo = tipo;
      }
      atacar() {
        let ataque;
        switch (this.tipo.toLowerCase()) {
          case "mago": ataque = "usou magia"; break;
          case "guerreiro": ataque = "usou espada"; break;
          case "monge": ataque = "usou artes marciais"; break;
          case "ninja": ataque = "usou shuriken"; break;
          default: ataque = "não tem ataque definido";
        }
        return `O ${this.tipo} ${this.nome} atacou e ${ataque}! Ele possui ${this.idade} anos.`;
      }
    }

    const resultadoEl = document.getElementById("resultado");
    const btn = document.getElementById("btnAtacar");
    const sfx = document.getElementById("sfx-battle");

    // melhora a label flutuante em navegadores sem :has (fallback)
    document.querySelectorAll(".fg input, .fg select").forEach(el => {
      const toggle = () => {
        el.closest(".fg").classList.toggle("filled", !!el.value);
      };
      ["change","input","blur"].forEach(evt => el.addEventListener(evt, toggle));
      toggle();
    });

    btn.addEventListener("click", () => {
      const nome = document.getElementById("nome").value.trim();
      const idade = document.getElementById("idade").value.trim();
      const tipo = document.getElementById("tipo").value;

      if (!nome || !idade || !tipo) {
        resultadoEl.className = "warn";
        resultadoEl.textContent = "Preencha todos os campos!";
        return;
      }

      const heroi = new Heroi(nome, Number(idade), tipo);
      resultadoEl.className = "ok";
      resultadoEl.textContent = heroi.atacar();

      // toca o áudio de batalha
      try {
        sfx.currentTime = 0;
        sfx.play();
      } catch (_) { /* ignore autoplay block */ }

      // efeito simples de “faíscas”
      spawnSparks(btn);
    });

    function spawnSparks(anchor) {
      const n = 16;
      const rect = anchor.getBoundingClientRect();
      for (let i = 0; i < n; i++) {
        const p = document.createElement("span");
        p.className = "spark";
        document.body.appendChild(p);
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2 + window.scrollY;
        p.style.left = x + "px";
        p.style.top = y + "px";
        const angle = (Math.PI * 2 * i) / n;
        const dist = 80 + Math.random() * 40;
        const tx = Math.cos(angle) * dist;
        const ty = Math.sin(angle) * dist;
        p.animate(
          [
            { transform: "translate(0,0) scale(1)", opacity: 1 },
            { transform: `translate(${tx}px, ${ty}px) scale(0)`, opacity: 0 }
          ],
          { duration: 600, easing: "cubic-bezier(.2,.7,.2,1)" }
        ).onfinish = () => p.remove();
      }
    }