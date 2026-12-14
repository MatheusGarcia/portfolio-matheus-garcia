# Portfólio pessoal - Matheus Felipe Garcia

Currículo online desenvolvido para a **Atividade Prática de Fundamentos da Programação Web** (UNINTER).

🔗 **Site publicado:** https://matheusgarcia.github.io/portfolio-matheus-garcia/

## Sobre o projeto

Site de página única (*single page*) com navegação por âncoras e menu fixo no topo, dividido em quatro seções:

| Seção | Conteúdo |
|---|---|
| **Sobre mim** | Apresentação, informações pessoais e hobbies |
| **Formação** | Formação acadêmica, cursos complementares e idiomas |
| **Portfólio** | Cartões com links para trabalhos realizados |
| **Contato** | Formulário (nome, e-mail e mensagem) com validação e redes sociais |

## Tecnologias

- **HTML5** semântico (`header`, `nav`, `main`, `section`, `article`, `footer`)
- **CSS3** puro: Flexbox, Grid, variáveis CSS, media queries e animações
- **JavaScript** puro (vanilla)

Nenhum framework ou biblioteca foi utilizado (sem Bootstrap, Tailwind, jQuery, React etc.).

## Funcionalidades em JavaScript

- Validação do formulário: todos os campos obrigatórios e e-mail no formato `usuario@dominio.com`, com mensagem de erro em cada campo.
- Simulação de envio: após validar, os campos são limpos e aparece um modal "Mensagem enviada com sucesso!".
- Menu responsivo (hambúrguer) que abre e fecha no celular.
- Alternância entre tema claro e escuro, com a escolha salva no `localStorage`.
- Destaque automático no menu da seção visível durante a rolagem.
- Animação de entrada dos elementos e das barras de idiomas.

## Estrutura de arquivos

```
portfolio-matheus-garcia/
├── index.html      # estrutura e conteúdo
├── css/
│   └── style.css   # estilos, temas e responsividade
├── js/
│   └── script.js   # interações e validação
├── img/            # imagens (foto de perfil)
└── README.md
```

## Como executar localmente

Basta abrir o arquivo `index.html` no navegador. Não há dependências nem etapa de build.

## Autor

**Matheus Felipe Garcia** - estudante de Ciência de Dados
