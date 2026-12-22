# ViewportExtractor

Choose your language | Escolha a sua língua:

[English](#english) | [Português](#português)

**Extract meaningful HTML content from the user's viewport and convert it into structured JSON.**

ViewportExtractor is a TypeScript library designed to extract relevant information from HTML elements visible in the user's viewport and transform it into a structured JSON representation.

## English

### Overview

ViewportExtractor was created to address a common need: converting the content currently displayed to a user into structured, reusable data.

Modern websites contain valuable information, but accessing that information programmatically often requires dealing with complex HTML structures, unnecessary attributes, scripts, styles, and other elements that do not contribute to the actual content.

ViewportExtractor aims to simplify this process by extracting meaningful information from the visible page and organizing it into JSON.

The resulting data can be reused by other applications, particularly Artificial Intelligence systems integrated directly into a website.

For example, an AI assistant integrated into an e-commerce platform could use the extracted product information to answer questions about prices, availability, descriptions, and other details without having to process the entire HTML document.

### Key Goals

- Extract meaningful content from the user's viewport.
- Convert HTML structures into structured JSON.
- Preserve relevant element information, such as text, links, images, and hierarchy.
- Reduce unnecessary HTML information.
- Provide reusable data for AI integrations and other automated systems.

### Installation

Clone the repository and install the dependencies:

```bash
git clone https://github.com/YOUR_USERNAME/ViewportExtractor.git

cd ViewportExtractor

pnpm install
```

### Basic Usage

Import the extractor into your project and use it to process the desired HTML content.

```typescript
import { ViewportExtractor } from "viewport-extractor";

// Example usage
const result = ViewportExtractor.extract();

console.log(JSON.stringify(result, null, 2));
```

*Note: The API shown above is illustrative and should be adjusted to match the actual exported API of the library.*

### Example

Consider the following HTML structure containing two product cards:

```html
<article class="product-card">
  <a href="/produto/vestido">
    <img
      src="https://example.com/vestido.png"
      alt="Vestido"
    >
  </a>

  <div>
    <h2>Vestido</h2>
    <p>Estoque: 4</p>
    <p>10.000,00 KZ</p>

    <button>Escolher opções</button>

    <a href="/produto/vestido">
      Ver produto
    </a>
  </div>
</article>
```

ViewportExtractor processes the HTML and produces a structured representation:

**Extracted JSON:**

```json
[
  {
    "tagName": "article",
    "text": [],
    "children": [
      {
        "tagName": "a",
        "href": "http://localhost:5501/produto/vestido",
        "children": [
          {
            "tagName": "img",
            "src": "https://example.com/vestido.png",
            "alt": "Vestido"
          }
        ]
      },
      {
        "tagName": "div",
        "text": [],
        "children": [
          {
            "tagName": "h2",
            "text": ["Vestido"]
          },
          {
            "tagName": "p",
            "text": ["Estoque: 4"]
          },
          {
            "tagName": "p",
            "text": ["10.000,00 KZ"]
          },
          {
            "tagName": "button",
            "text": ["Escolher opções"]
          },
          {
            "tagName": "a",
            "href": "http://localhost:5501/produto/vestido",
            "text": ["Ver produto"]
          }
        ]
      }
    ]
  }
]
```

The output focuses on meaningful content rather than reproducing the original HTML.

### AI Integration

One of the main motivations behind this project is making website content more accessible to Artificial Intelligence systems.

Instead of sending an entire HTML document to an AI model, an application could provide a compact JSON representation of the content currently visible to the user.

This creates opportunities for:

- AI-powered product recommendations.
- Context-aware website assistants.
- Automated content analysis.
- Intelligent search experiences.
- AI agents capable of understanding the current page context.

### Project Status

ViewportExtractor is currently under development.

Features, extraction behavior, and the public API may change as the project evolves.

---

## Português

### Visão Geral

O ViewportExtractor surgiu da necessidade de converter o conteúdo apresentado ao utilizador numa página web em dados estruturados no formato JSON.

Os websites modernos possuem uma grande quantidade de informação, mas aceder programaticamente a essa informação pode exigir o processamento de estruturas HTML complexas, atributos desnecessários, scripts, estilos e outros elementos que não representam o conteúdo propriamente dito.

O ViewportExtractor procura simplificar esse processo, extraindo informações relevantes dos elementos visíveis no viewport do utilizador e organizando-as numa estrutura JSON.

Esses dados podem ser reaproveitados por outras aplicações, especialmente sistemas de Inteligência Artificial integrados diretamente no próprio website.

Por exemplo, um assistente de IA integrado numa plataforma de comércio eletrónico poderá utilizar as informações extraídas dos produtos para responder a perguntas sobre preços, disponibilidade, descrições e outras características, sem precisar de processar todo o documento HTML.

### Objetivos

- Extrair conteúdo relevante do viewport do utilizador.
- Converter estruturas HTML em JSON.
- Preservar informações importantes, como textos, links, imagens e hierarquia dos elementos.
- Reduzir informações HTML desnecessárias.
- Disponibilizar dados reutilizáveis para integrações com IA e outros sistemas automatizados.

### Instalação

Clona o repositório e instala as dependências:

```bash
git clone https://github.com/YOUR_USERNAME/ViewportExtractor.git

cd ViewportExtractor

pnpm install
```

### Utilização Básica

Importa o extrator no teu projeto e utiliza-o para processar o conteúdo HTML pretendido.

```typescript
import { ViewportExtractor } from "viewport-extractor";

// Exemplo de utilização
const result = ViewportExtractor.extract();

console.log(JSON.stringify(result, null, 2));
```

*Nota: A API apresentada é ilustrativa e deverá ser ajustada conforme as exportações reais da biblioteca.*

### Exemplo de Conversão

Considera a seguinte estrutura HTML, que representa dois cartões de produtos:

```html
<article class="product-card">
  <a href="/produto/vestido">
    <img
      src="https://example.com/vestido.png"
      alt="Vestido"
    >
  </a>

  <div>
    <h2>Vestido</h2>
    <p>Estoque: 4</p>
    <p>10.000,00 KZ</p>

    <button>Escolher opções</button>

    <a href="/produto/vestido">
      Ver produto
    </a>
  </div>
</article>
```

O ViewportExtractor processa o HTML e produz uma representação estruturada:

**JSON extraído:**

```json
[
  {
    "tagName": "article",
    "text": [],
    "children": [
      {
        "tagName": "a",
        "href": "http://localhost:5501/produto/vestido",
        "children": [
          {
            "tagName": "img",
            "src": "https://example.com/vestido.png",
            "alt": "Vestido"
          }
        ]
      },
      {
        "tagName": "div",
        "text": [],
        "children": [
          {
            "tagName": "h2",
            "text": ["Vestido"]
          },
          {
            "tagName": "p",
            "text": ["Estoque: 4"]
          },
          {
            "tagName": "p",
            "text": ["10.000,00 KZ"]
          },
          {
            "tagName": "button",
            "text": ["Escolher opções"]
          },
          {
            "tagName": "a",
            "href": "http://localhost:5501/produto/vestido",
            "text": ["Ver produto"]
          }
        ]
      }
    ]
  }
]
```

O resultado concentra-se na informação relevante, evitando reproduzir toda a estrutura original do HTML.

### Integração com Inteligência Artificial

Uma das principais motivações deste projeto é facilitar o acesso de sistemas de Inteligência Artificial ao conteúdo de um website.

Em vez de enviar um documento HTML completo para um modelo de IA, uma aplicação poderá disponibilizar uma representação JSON compacta do conteúdo atualmente visível ao utilizador.

Isto abre possibilidades para:

- Recomendações de produtos baseadas em IA.
- Assistentes inteligentes integrados em websites.
- Análise automatizada de conteúdo.
- Experiências de pesquisa inteligentes.
- Agentes de IA capazes de compreender o contexto da página atual.

### Estado do Projeto

O ViewportExtractor encontra-se atualmente em desenvolvimento.

As funcionalidades, o comportamento da extração e a API pública poderão sofrer alterações durante a evolução do projeto.

---

## License

This project is licensed under the MIT License.