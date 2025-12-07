# Final Fantasy VII - Sephiroth Boss Fight

Uma recriação da boss fight final contra o Sephiroth do Final Fantasy VII (PS1) para web, com sistema de combate por turnos fiel ao jogo original.

## 🎮 Sobre o Projeto

Este projeto recria a épica batalha final contra o Sephiroth do Final Fantasy VII em uma experiência web interativa. Você controla o Cloud Strife em um combate por turnos com todas as mecânicas clássicas do jogo original, incluindo ataques físicos, magias, itens e Limit Breaks.

## ✨ Características

- **Sistema de Combate por Turnos**: Combate estilo Final Fantasy VII
- **Ações Completas**: Fight, Magic, Item e Limit Break
- **Magias**: Fire, Ice, Thunder e Cure
- **Sistema de HP/MP**: Barras de vida, mana e limite
- **Animações**: Efeitos visuais para ataques e magias
- **IA do Sephiroth**: Múltiplos ataques incluindo Super Nova, Octaslash e Heartless Angel
- **Visual Retro**: Estética pixelada estilo PS1
- **Perspectiva 3D**: Profundidade visual com Cloud na frente e Sephiroth ao fundo

## 🚀 Como Jogar

### Controles

- **Setas ↑↓**: Navegar pelos menus
- **Enter / Espaço**: Confirmar seleção
- **Escape**: Voltar ao menu anterior
- **Mouse**: Clique diretamente nas opções

### Ações Disponíveis

- **FIGHT**: Ataque físico
- **MAGIC**:
  - Fire (10 MP) - Dano de fogo
  - Ice (10 MP) - Dano de gelo
  - Thunder (10 MP) - Dano de raio
  - Cure (8 MP) - Recupera HP
- **ITEM**:
  - Potion - Restaura 30% do HP máximo
  - Phoenix Down - Restaura HP completo
- **LIMIT**: Omnislash (disponível quando HP ≤ 50%)

### Dicas

- Use Cure quando sua vida estiver baixa
- O Limit Break causa dano massivo - espere até seu HP estar abaixo de 50%
- Thunder causa mais dano que Fire e Ice
- Mantenha seus itens para emergências

## 🛠️ Tecnologias Utilizadas

- **HTML5**: Estrutura do jogo
- **CSS3**: Estilização e animações
- **JavaScript (Vanilla)**: Lógica do jogo e sistema de combate

## 📦 Instalação e Execução

### Pré-requisitos

- Um navegador web moderno (Chrome, Firefox, Edge, etc.)
- Um servidor web local (opcional, mas recomendado)

### Executando o Jogo

#### Opção 1: Servidor Local Simples (Recomendado)

1. Clone ou baixe o repositório
2. Abra um terminal na pasta do projeto
3. Execute um dos comandos abaixo:

**Python 3:**

```bash
python -m http.server 8000
```

**Node.js (com http-server):**

```bash
npx http-server -p 8000
```

**PHP:**

```bash
php -S localhost:8000
```

4. Abra seu navegador e acesse: `http://localhost:8000`

#### Opção 2: Abrir Diretamente

Você pode abrir o arquivo `index.html` diretamente no navegador, mas algumas funcionalidades podem não funcionar devido às políticas CORS.

## 📁 Estrutura do Projeto

```
sephiroth/
├── index.html          # Estrutura HTML do jogo
├── styles.css          # Estilização e animações
├── game.js             # Lógica do jogo e sistema de combate
├── Cloud.png           # Sprite do Cloud
├── Sephiroth.png       # Sprite do Sephiroth
└── README.md           # Este arquivo
```

## 🎯 Sistema de Combate

### Status Base

**Cloud:**

- HP: 9999
- MP: 999
- Ataque: 400
- Defesa: 80

**Sephiroth:**

- HP: 15000
- Ataque: 250
- Defesa: 120

### Cálculo de Dano

- **Ataque Físico**: `(Ataque - Defesa × 0.5) × Multiplicador × Variação (80-120%)`
- **Magia**: `(Poder - Defesa × 0.3) × Multiplicador × Variação (90-110%)`
- **Limit Break**: Causa 3x o dano de um ataque normal com multiplicador 2.0

### Ataques do Sephiroth

- **Ataque Normal**: Dano básico
- **Heartless Angel** (a cada 4 turnos): Dano aumentado
- **Octaslash** (HP < 30%): Dano massivo
- **Super Nova** (HP < 30%, a cada 3 turnos): Ataque devastador

## 🎨 Características Visuais

- Fonte pixelada "Press Start 2P"
- Background com efeitos de mako energy
- Animações suaves de flutuação
- Efeitos de brilho e sombras
- Interface retrô estilo PS1

## 🔧 Personalização

Você pode ajustar o balanceamento editando os valores em `game.js`:

```javascript
const gameState = {
  player: {
    attack: 400, // Aumentar para mais dano
    maxHP: 9999, // Ajustar vida máxima
    // ...
  },
  enemy: {
    maxHP: 15000, // Ajustar vida do boss
    attack: 250, // Ajustar poder do boss
    // ...
  },
};
```

## 📝 Licença

Este projeto é uma recriação não oficial para fins educacionais e de entretenimento. Final Fantasy VII é propriedade da Square Enix.

## 🙏 Créditos

- **Jogo Original**: Final Fantasy VII - Square Enix
- **Sprites**: Record Keeper / Sprites originais do FFVII
- **Inspiração**: Boss Fight Final contra Sephiroth

---

**Divirta-se enfrentando o Sephiroth! ⚔️**
