# 🌐 Simulador de Planos de Internet

Aplicação web que permite ao cliente montar e simular o valor mensal de um plano de internet, escolhendo a velocidade e um serviço adicional, com resumo exibido na própria página — sem recarregar.

![Preview do projeto](assets/preview.png)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/status-conclu%C3%ADdo-brightgreen?style=flat-square)

---

## 📋 Sobre o projeto

Este projeto foi desenvolvido como **Atividade Prática — Simulador de Planos de Internet**.

O usuário informa o nome, escolhe um plano e, opcionalmente, um serviço adicional. Ao simular, o sistema valida os campos, calcula o total mensal e apresenta um resumo da contratação. Tudo é feito no navegador, com JavaScript puro, sem back-end e sem recarregar a página.

## ✨ Funcionalidades

- Cadastro do nome do cliente
- Seleção entre 4 planos de internet
- Seleção de serviço adicional (opcional)
- Cálculo automático do valor mensal
- Resumo da contratação na própria página
- Validação de campos obrigatórios com mensagem de erro em **vermelho**
- Mensagem de sucesso em **verde**
- Botão **Limpar** que zera o formulário e o resultado
- Layout responsivo e centralizado

## 💰 Planos disponíveis

| Plano | Valor mensal |
| :--- | ---: |
| 200 Mega | R$ 79,90 |
| 400 Mega | R$ 99,90 |
| 600 Mega | R$ 129,90 |
| 1 Giga | R$ 159,90 |

## 🔌 Serviços adicionais

| Serviço | Valor mensal |
| :--- | ---: |
| Nenhum | R$ 0,00 |
| Streaming | R$ 29,90 |
| Telefonia fixa | R$ 19,90 |
| Streaming + Telefonia | R$ 39,90 |

## ⚙️ Regras de funcionamento

1. Capturar os valores informados pelo usuário
2. Verificar se todos os campos foram preenchidos
3. Identificar o valor do plano selecionado
4. Identificar o valor do serviço adicional
5. Calcular o valor mensal total: `plano + adicional`
6. Apresentar o resumo da contratação

- **Campos vazios** → mensagem de erro em vermelho
- **Simulação válida** → mensagem de sucesso em verde com o total formatado em reais
- **Limpar** → `reset()` no formulário e remoção do resultado

## 🚀 Como executar

Não é necessário instalar nada. Basta clonar o repositório e abrir o `index.html` no navegador:

```bash
git clone https://github.com/Samoody/simulador-internet.git
cd simulador-internet
```

Depois, dê duplo clique no `index.html` ou use:

```bash
xdg-open index.html   # Linux
open index.html       # macOS
start index.html      # Windows
```

> Também funciona com a extensão **Live Server** do VS Code.

## 📁 Estrutura do projeto

```
simulador-internet/
├── index.html        # Estrutura da página e formulário
├── style.css         # Estilização e responsividade
├── script.js         # Validação, cálculo e exibição do resultado
├── assets/
│   └── preview.png   # Imagem de demonstração
└── README.md
```

## 🛠️ Tecnologias e requisitos atendidos

| Requisito | Onde está |
| :--- | :--- |
| HTML, CSS e JS em arquivos separados | `index.html`, `style.css`, `script.js` |
| `getElementById()` | Captura dos elementos no início do `script.js` |
| `.value` | Leitura dos campos `nome`, `plano` e `adicional` |
| `addEventListener()` | Eventos de `submit` e `click` |
| Evento `submit` | Envio do formulário |
| `event.preventDefault()` | Evita o recarregamento da página |
| Estruturas condicionais | Validação dos campos |
| `textContent` | Exibição do resumo e das mensagens |
| `style.color` | Verde para sucesso, vermelho para erro |
| `reset()` | Limpeza do formulário |

## 👤 Autor

Desenvolvido por **Samoody** — [github.com/Samoody](https://github.com/Samoody)

---

<p align="center">Feito com 💙 para a atividade prática de Desenvolvimento Web.</p>
