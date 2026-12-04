import type { LocaleContent } from "../types";

const content: LocaleContent = {
  home: {
    title: "worldof.tools: ferramentas grátis que rodam no seu navegador",
    metaDescription:
      "Ferramentas grátis para comprimir, converter e redimensionar vídeo, imagens, áudio e PDFs. Tudo roda no seu navegador. Seus arquivos nunca saem do seu dispositivo.",
    h1: "Ferramentas grátis para arquivos que rodam no seu navegador",
    intro:
      "Comprima, converta e edite vídeo, áudio, imagens e PDFs. Sem conta, e seus arquivos nunca saem do seu dispositivo.",
  },
  tools: [
    {
      slug: "compress-pdf",
      localSlug: "comprimir-pdf",
      primaryKeyword: "comprimir pdf",
      secondaryKeywords: [
        "diminuir tamanho de pdf",
        "reduzir pdf",
        "compactar pdf",
        "reduzir tamanho de pdf para e-mail",
      ],
      title: "Comprimir PDF online, grátis e sem enviar arquivo",
      h1: "Comprimir PDF",
      blurb: "Melhor para digitalizações e PDFs com muitas fotos",
      metaDescription:
        "Para comprimir PDF no navegador, salve cada página como uma imagem menor. Ideal para digitalizações e PDFs com fotos. Nada é enviado e o tamanho é conferido.",
      shortAnswer:
        "Para comprimir PDF, escolha o arquivo, selecione Leve, Médio ou Forte e clique em Comprimir PDF. Cada página é salva como uma imagem JPEG em resolução menor, o que reduz muito o tamanho de digitalizações. O texto passa a fazer parte da imagem, então não pode mais ser selecionado.",
      actionLabel: "Comprimir PDF",
      howItWorks: [
        "Escolha o PDF. O PDF.js abre o arquivo no seu navegador.",
        "Escolha um nível. Médio, com 110 DPI, é o padrão para diminuir tamanho de pdf escaneado sem deixá-lo ilegível.",
        "Este compressor de PDF desenha cada página como uma imagem JPEG e monta um novo PDF com o mesmo tamanho de página.",
        "Se o resultado não ficar menor, por exemplo em um PDF com quase só texto, a ferramenta avisa você e não mantém o resultado.",
        "Baixe o PDF menor, por exemplo para reduzir pdf antes de enviá-lo por e-mail.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Método",
          value: "Cada página é redesenhada como imagem JPEG na resolução escolhida",
        },
        {
          label: "Níveis",
          value: "Leve 150 DPI, Médio 110 DPI, Forte 72 DPI",
        },
        {
          label: "Ideal para",
          value: "Documentos digitalizados e PDFs com muitas fotos",
        },
        {
          label: "Texto",
          value: "Passa a fazer parte da imagem, então não pode mais ser selecionado, pesquisado nem copiado",
        },
        {
          label: "Limite de páginas",
          value: "Até 300 páginas por vez",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "200 MB por arquivo no computador, 100 MB por arquivo no celular",
        },
        {
          label: "Navegadores",
          value: "Versões atuais de Chrome, Edge, Firefox e Safari",
        },
      ],
      faqs: [
        {
          q: "Como deixar um PDF menor para enviar por e-mail?",
          a: "Escolha o arquivo aqui e clique em Comprimir PDF. Em digitalizações, o nível Médio costuma deixar o arquivo bem abaixo de 25 MB. Depois, confira o tamanho em relação ao limite do seu e-mail.",
        },
        {
          q: "Por que não consigo selecionar o texto depois de comprimir?",
          a: "Cada página é salva como imagem, e é isso que deixa as digitalizações bem menores. Guarde o original se precisar copiar o texto.",
        },
        {
          q: "Por que meu PDF não ficou menor?",
          a: "PDFs com texto digitado já são compactos. Transformá-los em imagens deixaria o arquivo maior, então a ferramenta para e avisa você.",
        },
        {
          q: "Meu PDF é enviado para ser comprimido?",
          a: "Não. As páginas são desenhadas e salvas no seu navegador, então o arquivo fica no seu dispositivo.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Até 200 MB",
          detail: "No computador",
        },
        {
          title: "PDF menor na saída",
          detail: "Páginas salvas como imagens",
        },
      ],
      options: {
        level: {
          label: "Compressão",
          choices: {
            light: "Leve: 150 DPI, melhor qualidade",
            medium: "Médio: 110 DPI, equilibrado",
            strong: "Forte: 72 DPI, arquivo menor",
          },
        },
      },
    },
    {
      slug: "merge-pdf",
      localSlug: "juntar-pdf",
      primaryKeyword: "juntar pdf",
      secondaryKeywords: [
        "unir pdf",
        "mesclar pdf",
        "combinar arquivos pdf",
        "juntar pdfs em ordem",
      ],
      title: "Juntar PDF no navegador, sem enviar arquivo",
      h1: "Juntar PDF em um só arquivo",
      blurb: "Até 50 PDFs na sua ordem, salvos em merged.pdf",
      metaDescription:
        "Para juntar PDF na ordem que você quiser, escolha até 50 arquivos e baixe um só chamado merged.pdf. Funciona no navegador, e nada é enviado.",
      shortAnswer:
        "Para juntar PDF em um só arquivo, escolha dois ou mais PDFs, coloque-os na ordem desejada e clique em Juntar PDFs. Você baixa um arquivo chamado merged.pdf.",
      actionLabel: "Juntar PDFs",
      howItWorks: [
        "Escolha dois ou mais PDFs, até 50 no total. Eles aparecem em uma lista.",
        "Use Subir e Descer para juntar pdfs em ordem, ou Remover para tirar um arquivo da lista.",
        "Clique em Adicionar mais arquivos se precisar incluir outro PDF.",
        "Clique em Juntar PDFs para unir pdf. As páginas seguem a ordem da lista.",
        "Baixe o merged.pdf.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Entrada",
          value: "Dois ou mais PDFs, até 50",
        },
        {
          label: "Saída",
          value: "Um PDF chamado merged.pdf",
        },
        {
          label: "Qualidade",
          value: "As páginas são copiadas como estão, não redesenhadas, então o texto continua selecionável e a qualidade não muda",
        },
        {
          label: "Não mantido",
          value: "Marcadores. Campos de formulário preenchíveis podem não funcionar no arquivo unido",
        },
        {
          label: "Arquivos bloqueados",
          value: "Um PDF protegido por senha precisa ser desbloqueado antes de ser juntado. A ferramenta diz qual arquivo está bloqueado",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "200 MB por arquivo no computador, 100 MB por arquivo no celular",
        },
        {
          label: "Navegadores",
          value: "Versões atuais de Chrome, Edge, Firefox e Safari",
        },
      ],
      faqs: [
        {
          q: "Como juntar dois arquivos PDF em um só?",
          a: "Escolha os dois PDFs, coloque-os na ordem com Subir e Descer e clique em Juntar PDFs. Você baixa um arquivo chamado merged.pdf.",
        },
        {
          q: "Juntar PDFs diminui a qualidade?",
          a: "Não. As páginas são copiadas como estão, e não redesenhadas, então o texto continua selecionável e a qualidade não muda.",
        },
        {
          q: "Posso mudar a ordem das páginas?",
          a: "Sim. As páginas são unidas na ordem da lista, então use Subir e Descer para mover um arquivo antes ou depois de outro.",
        },
        {
          q: "Por que meu PDF não junta?",
          a: "Um PDF protegido por senha precisa ser desbloqueado antes de ser juntado. A ferramenta avisa qual arquivo está bloqueado.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Até 200 MB",
          detail: "Por arquivo, no computador",
        },
        {
          title: "Um PDF na saída",
          detail: "Páginas copiadas como estão",
        },
      ],
    },
    {
      slug: "pdf-to-jpg",
      localSlug: "pdf-para-jpg",
      primaryKeyword: "pdf para jpg",
      secondaryKeywords: [
        "converter pdf em imagem",
        "pdf em jpeg",
        "salvar pdf como jpeg",
        "página de pdf em jpg",
      ],
      title: "PDF para JPG, feito no seu navegador e sem envio",
      h1: "Converter PDF para JPG",
      blurb: "72, 150 ou 300 DPI, até 100 páginas por vez",
      metaDescription:
        "Converta PDF para JPG, uma imagem por página, em 72, 150 ou 300 DPI. Escolha as páginas, até 100 por vez. Feito no seu navegador, sem envio de arquivos.",
      shortAnswer:
        "Para converter PDF para JPG, escolha o arquivo, selecione 72, 150 ou 300 DPI e clique em Converter para JPG. Assim você salva uma página de PDF como JPEG, em formato de imagem.",
      actionLabel: "Converter para JPG",
      howItWorks: [
        "Escolha um PDF. O PDF.js, o leitor de PDF criado pela Mozilla, abre o arquivo no seu navegador.",
        "Escolha a resolução: 72 DPI para arquivo pequeno, 150 DPI para nítido na tela ou 300 DPI para impressão.",
        "Deixe Páginas vazio para todas as páginas, ou digite páginas como 1-3, 5.",
        "Para converter PDF em imagem, clique em Converter para JPG. Um resultado de uma página baixa como JPG, e mais páginas baixam em um arquivo ZIP.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Resolução",
          value: "72 DPI para arquivo pequeno, 150 DPI para nítido na tela (o padrão) ou 300 DPI para impressão",
        },
        {
          label: "Saída",
          value: "Um JPG para resultado de uma página, ou um arquivo ZIP com nomes como page-001.jpg para mais páginas",
        },
        {
          label: "Limite de páginas",
          value: "Até 100 páginas por vez",
        },
        {
          label: "Fundo",
          value: "As páginas ganham fundo branco, e os JPGs são salvos com qualidade 90",
        },
        {
          label: "Páginas grandes",
          value: "Páginas muito grandes são reduzidas para ficar abaixo de cerca de 16 milhões de pixels",
        },
        {
          label: "Texto",
          value: "Ao converter pdf em jpeg, o texto faz parte da imagem, então não pode mais ser selecionado nem pesquisado",
        },
        {
          label: "Senhas",
          value: "PDFs protegidos por senha não são compatíveis",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "200 MB por arquivo no computador, 100 MB por arquivo no celular",
        },
        {
          label: "Navegadores",
          value: "Versões atuais de Chrome, Edge, Firefox e Safari",
        },
      ],
      faqs: [
        {
          q: "Qual resolução escolher para PDF em JPG?",
          a: "Use 150 DPI para a maioria das páginas, pois fica nítido na tela. Escolha 300 DPI se for imprimir o JPG, ou 72 DPI quando o tamanho do arquivo for mais importante.",
        },
        {
          q: "Como converter só algumas páginas de PDF para JPG?",
          a: "Digite as páginas no campo Páginas, como 1-3, 5. Deixe vazio para converter todas.",
        },
        {
          q: "Posso converter um PDF protegido por senha para JPG?",
          a: "Não. PDFs protegidos por senha não são compatíveis.",
        },
        {
          q: "Ainda consigo selecionar o texto no JPG?",
          a: "Não. O texto no JPG faz parte da imagem, então não pode ser selecionado nem pesquisado.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Até 200 MB",
          detail: "No computador",
        },
        {
          title: "JPG ou ZIP na saída",
          detail: "Uma imagem por página",
        },
      ],
      options: {
        dpi: {
          label: "Resolução",
          choices: {
            "72": "72 DPI, arquivo pequeno",
            "150": "150 DPI, nítido na tela",
            "300": "300 DPI, para impressão",
          },
        },
        pages: {
          label: "Páginas",
          hint: "Deixe vazio para todas as páginas, ou digite páginas como 1-3, 5.",
          placeholder: "Todas as páginas",
        },
      },
    },
    {
      slug: "image-to-pdf",
      localSlug: "imagem-para-pdf",
      primaryKeyword: "imagem para pdf",
      secondaryKeywords: [
        "jpg para pdf",
        "foto para pdf",
        "juntar imagens em pdf",
        "png para pdf",
      ],
      title: "Imagem para PDF online, sem enviar arquivo",
      h1: "Converter imagem para PDF",
      blurb: "Uma imagem por página, em A4, Carta ou tamanho da imagem",
      metaDescription:
        "Para converter imagem para PDF, junte uma ou várias imagens, uma por página. Defina a ordem e escolha A4, Carta ou a forma da imagem. Feito no seu navegador.",
      shortAnswer:
        "Para converter imagem para PDF, como JPG para PDF ou PNG para PDF, escolha uma ou mais imagens, organize a ordem e clique em Criar PDF. Cada imagem vira uma página montada no seu navegador.",
      actionLabel: "Criar PDF",
      howItWorks: [
        "Escolha uma imagem ou várias para juntar imagens em PDF. Elas aparecem em uma lista.",
        "Use Mover para cima e Mover para baixo para definir a ordem das páginas, ou Remover para tirar uma imagem da lista.",
        "Adicione mais arquivos com o botão Adicionar mais arquivos, se precisar.",
        "Escolha o tamanho da página: a forma da própria imagem, A4 ou Carta.",
        "Clique em Criar PDF e baixe o arquivo.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Entrada",
          value: "JPG, PNG, WebP, HEIC e outros formatos de imagem comuns, para jpg para pdf ou png para pdf",
        },
        {
          label: "Saída",
          value: "Um PDF com uma imagem por página",
        },
        {
          label: "Tamanho da página",
          value: "Mesma forma de cada imagem, A4 ou Carta",
        },
        {
          label: "Disposição na página",
          value: "Em A4 e Carta, a imagem fica centralizada com margem. Imagens largas viram a página de lado",
        },
        {
          label: "Qualidade da imagem",
          value: "As imagens são guardadas como JPG com qualidade 90. Imagens muito grandes são reduzidas para 3000 pixels no lado maior",
        },
        {
          label: "Limite",
          value: "Até 50 imagens, 50 MB cada no computador e 30 MB cada no celular",
        },
        {
          label: "Navegadores",
          value: "Chrome e Edge versão 69 ou posterior, Firefox 105 ou posterior, Safari 16.4 ou posterior",
        },
      ],
      faqs: [
        {
          q: "Como colocar várias imagens em um só PDF?",
          a: "Escolha as imagens juntas e organize a ordem com Mover para cima e Mover para baixo. Clique em Criar PDF, e cada imagem vira uma página na ordem mostrada.",
        },
        {
          q: "Posso mudar o tamanho da página?",
          a: "Sim. Escolha a forma da própria imagem, A4 ou Carta. Em A4 e Carta, a imagem fica centralizada com margem.",
        },
        {
          q: "Quantas imagens posso adicionar?",
          a: "Até 50 imagens. Cada uma pode ter até 50 MB no computador ou 30 MB no celular.",
        },
        {
          q: "O PDF perde qualidade de imagem?",
          a: "As imagens são guardadas como JPG com qualidade 90 dentro do PDF. Imagens muito grandes são reduzidas antes para 3000 pixels no lado maior.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Até 50 MB",
          detail: "Por arquivo, no computador",
        },
        {
          title: "PDF na saída",
          detail: "Uma imagem por página",
        },
      ],
      options: {
        page: {
          label: "Tamanho da página",
          choices: {
            fit: "Mesma forma de cada imagem",
            a4: "A4",
            letter: "Carta",
          },
        },
      },
    },
    {
      slug: "compress-image",
      localSlug: "comprimir-imagem",
      primaryKeyword: "comprimir imagem",
      secondaryKeywords: [
        "diminuir tamanho de imagem",
        "reduzir foto",
        "compressor de imagem online",
        "comprimir foto para 500kb",
      ],
      title: "Comprimir imagem online em KB, sem enviar arquivo",
      h1: "Comprimir imagem",
      blurb: "Defina qualquer limite em KB, padrão de 500 KB",
      metaDescription:
        "Para comprimir imagem no navegador, use 500 KB ou digite o tamanho que quiser. A qualidade cai antes de as dimensões serem reduzidas. Nada é enviado.",
      shortAnswer:
        "Para comprimir imagem e reduzir o tamanho da foto, escolha a imagem, mantenha 500 KB ou digite o seu limite em KB, e clique em Comprimir imagem.",
      actionLabel: "Comprimir imagem",
      howItWorks: [
        "Escolha uma foto em JPG, PNG, WebP ou HEIC do seu celular ou computador.",
        "Mantenha o padrão de 500 KB ou digite o limite exato em KB que o seu site exige.",
        "Para diminuir tamanho de imagem sem perder nitidez, o processo testa níveis de qualidade JPEG entre 92 e 60.",
        "Só se a foto ainda passar do limite na qualidade 60, as dimensões em pixels são reduzidas e o teste é feito de novo.",
        "Veja a prévia do JPG comprimido e baixe o arquivo direto no navegador.",
      ],
      facts: [
        {
          label: "Limite de tamanho",
          value: "500 KB por padrão. Digite qualquer limite em KB que precisar",
        },
        {
          label: "Uso comum",
          value: "Para reduzir foto de alta resolução antes de enviar a sites, fotos de portfólio e anexos de e-mail",
        },
        {
          label: "Formato de saída",
          value: "JPG",
        },
        {
          label: "Ordem de compressão",
          value: "Testa a qualidade JPEG de 92 até 60 antes de reduzir a largura ou a altura",
        },
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "50 MB no computador, 30 MB no celular",
        },
        {
          label: "Navegadores",
          value: "Chrome e Edge versão 69 ou posterior, Firefox 105 ou posterior, Safari 16.4 ou posterior",
        },
      ],
      faqs: [
        {
          q: "Como comprimir uma imagem sem deixá-la borrada?",
          a: "Comece com um limite como 500 KB. Assim a ferramenta só ajusta a qualidade do JPEG e mantém a largura e a altura originais em pixels.",
        },
        {
          q: "Posso digitar um limite em KB diferente de 500 KB?",
          a: "Sim. Digite na caixa de KB o limite que você precisar, por exemplo 20, 50, 100 ou 200.",
        },
        {
          q: "O que acontece com o fundo transparente de um PNG?",
          a: "Como a compressão por tamanho gera um JPG, os pixels de fundo transparentes são preenchidos com branco sólido.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Limite de 500 KB",
          detail: "Digite o tamanho que precisar",
        },
        {
          title: "JPG na saída",
          detail: "Conferido abaixo do limite",
        },
      ],
    },
    {
      slug: "resize-image",
      localSlug: "redimensionar-imagem",
      primaryKeyword: "redimensionar imagem",
      secondaryKeywords: [
        "mudar tamanho da imagem",
        "redimensionar foto em pixels",
        "diminuir imagem em pixels",
        "redimensionador de imagem online",
      ],
      title: "Redimensionar imagem online, grátis e sem enviar arquivo",
      h1: "Redimensionar imagem online",
      blurb: "Digite largura e altura em pixels, ou metade do tamanho",
      metaDescription:
        "Para redimensionar imagem em pixels, use este redimensionador no navegador. Digite largura e altura, ou use metade ou um quarto do tamanho. Nada é enviado.",
      shortAnswer:
        "Para redimensionar imagem e mudar o tamanho da imagem em pixels, escolha o arquivo, digite a largura e a altura e clique em Redimensionar imagem. As proporções ficam travadas, a menos que você desative essa opção.",
      actionLabel: "Redimensionar imagem",
      howItWorks: [
        "Escolha uma imagem. A página mostra uma prévia e o tamanho original em pixels.",
        "Para mudar tamanho da imagem, digite a largura ou a altura. Manter proporções vem ligado por padrão, então o outro lado é preenchido sozinho.",
        "Ou clique em Metade do tamanho ou Um quarto do tamanho para preencher os dois campos de uma vez.",
        "Clique em Redimensionar imagem. Este redimensionador de imagem online desenha a imagem no novo tamanho, no seu navegador.",
        "Baixe a imagem redimensionada.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Formato de saída",
          value: "JPG, PNG e WebP mantêm o formato. Outros formatos são salvos como JPG",
        },
        {
          label: "Qualidade",
          value: "JPG e WebP são salvos com qualidade 90",
        },
        {
          label: "Lado maior",
          value: "12000 pixels",
        },
        {
          label: "Total de pixels",
          value: "Cerca de 16 milhões de pixels",
        },
        {
          label: "Proporções",
          value: "Mantidas por padrão. Desative Manter proporções para definir largura e altura separadamente",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "50 MB no computador, 30 MB no celular",
        },
        {
          label: "Navegadores",
          value: "Chrome e Edge versão 69 ou posterior, Firefox 105 ou posterior, Safari 16.4 ou posterior",
        },
      ],
      faqs: [
        {
          q: "Como redimensionar uma imagem em pixels?",
          a: "Escolha a imagem, digite uma largura ou altura em pixels e clique em Redimensionar imagem. Com Manter proporções ligado, o outro lado é calculado para você.",
        },
        {
          q: "Aumentar uma imagem a deixa mais nítida?",
          a: "Não. Deixar uma imagem maior que o original não acrescenta detalhes, então ela pode ficar suave.",
        },
        {
          q: "O redimensionamento mantém o formato da imagem?",
          a: "JPG, PNG e WebP mantêm o formato. Outros formatos são salvos como JPG. Arquivos JPG e WebP são salvos com qualidade 90.",
        },
        {
          q: "Qual é o maior tamanho que posso definir?",
          a: "O lado mais longo pode ter até 12000 pixels, e o total pode chegar a cerca de 16 milhões de pixels. Tamanhos acima desses limites não são permitidos.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Até 50 MB",
          detail: "No computador",
        },
        {
          title: "Mesmo formato na saída",
          detail: "JPG, PNG e WebP continuam iguais",
        },
      ],
    },
    {
      slug: "heic-to-jpg",
      localSlug: "heic-para-jpg",
      primaryKeyword: "heic para jpg",
      secondaryKeywords: [
        "converter heic para jpg",
        "converter foto do iphone para jpg",
        "conversor de heic para jpg",
        "abrir foto heic no windows",
      ],
      title: "Converter HEIC para JPG online, sem enviar arquivo",
      h1: "Converter HEIC para JPG",
      blurb: "Abra fotos do iPhone no Windows e em formulários",
      metaDescription:
        "Para converter HEIC para JPG, use este conversor no navegador. Escolha a qualidade do JPG e baixe o arquivo. Sua foto não é enviada para nenhum servidor.",
      shortAnswer:
        "Para converter HEIC para JPG e abrir a foto do iPhone no Windows, use este conversor no navegador. Escolha o arquivo HEIC, selecione a qualidade e clique em Converter para JPG.",
      actionLabel: "Converter para JPG",
      howItWorks: [
        "Escolha uma foto HEIC ou HEIF do seu iPhone ou computador.",
        "Escolha a qualidade do JPG: 92 para o maior arquivo, 80 equilibrado, ou 60 para o menor.",
        "Clique em Converter para JPG. Este conversor de HEIC para JPG decodifica a foto no seu navegador.",
        "A foto é girada na posição correta antes de ser salva.",
        "Baixe o arquivo JPG quando a conversão terminar.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Entrada",
          value: "Fotos HEIC ou HEIF, como as salvas por um iPhone",
        },
        {
          label: "Saída",
          value: "JPG. Para abrir foto HEIC no Windows, o JPG é a opção mais fácil",
        },
        {
          label: "Qualidade",
          value: "92 para o maior arquivo, 80 equilibrado, ou 60 para o menor arquivo",
        },
        {
          label: "Decodificação",
          value: "O Safari lê HEIC por conta própria. Outros navegadores baixam um decodificador quando a primeira foto é convertida",
        },
        {
          label: "Várias imagens",
          value: "Um arquivo HEIC com várias imagens entrega a principal",
        },
        {
          label: "Live Photos",
          value: "A parte em vídeo de uma Live Photo não é incluída",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "50 MB no computador, 30 MB no celular",
        },
        {
          label: "Navegadores",
          value: "Chrome e Edge versão 69 ou posterior, Firefox 105 ou posterior, Safari 16.4 ou posterior",
        },
      ],
      faqs: [
        {
          q: "Como converter uma foto HEIC para JPG?",
          a: "Escolha a foto HEIC, selecione a qualidade e clique em Converter para JPG. Baixe o JPG quando a conversão terminar.",
        },
        {
          q: "Por que minha foto do iPhone não abre no Windows?",
          a: "Os iPhones salvam fotos em HEIC por padrão. Muitos aplicativos, sites e formulários de envio do Windows não abrem HEIC, então uma cópia em JPG é mais fácil de usar.",
        },
        {
          q: "Posso converter várias fotos HEIC de uma vez?",
          a: "Não. A ferramenta converte uma foto por vez, então repita os passos para cada imagem.",
        },
        {
          q: "O JPG mantém a orientação da foto?",
          a: "Sim. A foto é girada na posição correta antes de ser salva, então não sai de lado.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Até 50 MB",
          detail: "No computador",
        },
        {
          title: "JPG na saída",
          detail: "Pronto para baixar",
        },
      ],
      options: {
        quality: {
          label: "Qualidade",
          choices: {
            "60": "Mais baixa, arquivo menor",
            "80": "Equilibrada",
            "92": "Alta, arquivo maior",
          },
        },
      },
      commonMistake: {
        message: "Essa foto já é um JPG, então não há nada para converter.",
        hint: "Um iPhone costuma entregar aos sites uma cópia em JPG quando você escolhe a foto na galeria. Para converter o arquivo HEIC original, escolha-o no app Arquivos, ou abra esta página em um computador.",
      },
    },
    {
      slug: "compress-video-to-size",
      localSlug: "comprimir-video",
      primaryKeyword: "comprimir vídeo",
      secondaryKeywords: [
        "diminuir tamanho de vídeo",
        "comprimir vídeo para 10mb",
        "reduzir tamanho do arquivo de vídeo",
        "deixar vídeo menor",
      ],
      title: "Comprimir vídeo em um tamanho definido, grátis e privado",
      h1: "Comprimir vídeo para um tamanho definido",
      blurb: "Digite um limite em MB, o bitrate se ajusta a ele",
      metaDescription:
        "Para comprimir vídeo em um tamanho específico em MB, escolha o alvo e a ferramenta ajusta o arquivo no seu navegador. Sem envio e sem conta.",
      shortAnswer:
        "Para comprimir vídeo em um tamanho específico em MB, escolha o arquivo, digite o tamanho que você precisa e clique em Comprimir vídeo. Este redutor de vídeo define o bitrate pelo tamanho escolhido e pela duração do clipe, e depois confere se o resultado cabe no limite.",
      actionLabel: "Comprimir vídeo",
      howItWorks: [
        "Escolha um vídeo do seu celular ou computador. Ele fica no seu dispositivo.",
        "Digite o tamanho em MB, como 10 MB, que é o padrão. Assim você consegue comprimir vídeo para 10mb.",
        "A ferramenta divide o tamanho pela duração do vídeo para obter um bitrate, e deixa uma pequena margem de segurança.",
        "Se esse bitrate for baixo demais para ficar bom, a resolução também é reduzida, para reduzir tamanho do arquivo de vídeo sem estragar a imagem.",
        "O resultado é conferido para ficar abaixo do limite. Se o arquivo estiver acima do alvo, a ferramenta tenta de novo com um valor mais baixo antes de você baixar.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo",
        },
        {
          label: "Envio",
          value: "Nenhum. O vídeo nunca é enviado para um servidor",
        },
        {
          label: "Alvo padrão",
          value: "10 MB. Você pode digitar qualquer tamanho",
        },
        {
          label: "Conta",
          value: "Não é preciso",
        },
        {
          label: "Formatos de entrada",
          value: "MP4, MOV, WebM e MKV, quando o seu navegador consegue decodificar o vídeo",
        },
        {
          label: "Formato de saída",
          value: "MP4 com vídeo H.264 e som AAC",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "2 GB no computador, 1 GB no celular",
        },
        {
          label: "Navegadores",
          value: "Chrome e Edge versão 94 ou posterior, Safari 16.4 ou posterior, Firefox 130 ou posterior no computador",
        },
      ],
      faqs: [
        {
          q: "Como comprimir um vídeo para um tamanho específico?",
          a: "Escolha o vídeo, digite o tamanho que você precisa em MB e clique em Comprimir vídeo. A ferramenta calcula o bitrate que cabe no alvo e confere o tamanho final antes de você baixar.",
        },
        {
          q: "Comprimir um vídeo para um tamanho menor reduz a qualidade?",
          a: "Sim. Um arquivo menor tem menos bits para cada segundo de vídeo, então parte dos detalhes se perde. Clipes curtos mantêm mais qualidade do que vídeos longos com o mesmo tamanho. Em vídeos longos e alvos pequenos, a ferramenta reduz a resolução para a imagem continuar limpa.",
        },
        {
          q: "Meu vídeo é enviado para algum servidor?",
          a: "Não. O vídeo é lido e comprimido pelo seu próprio navegador. Nada é enviado para lugar nenhum, então também funciona com vídeos privados.",
        },
        {
          q: "Por que o resultado ficou um pouco menor que meu alvo?",
          a: "A ferramenta mira um pouco abaixo do alvo de propósito. Os codificadores de vídeo não atingem um tamanho exato, então a margem garante que o arquivo caiba no limite.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Alvo de 10 MB",
          detail: "Digite o tamanho que precisar",
        },
        {
          title: "MP4 na saída",
          detail: "Vídeo H.264, som AAC",
        },
      ],
    },
    {
      slug: "compress-video-for-whatsapp",
      localSlug: "comprimir-video-para-whatsapp",
      primaryKeyword: "comprimir vídeo para whatsapp",
      secondaryKeywords: [
        "enviar vídeo grande no whatsapp",
        "limite de tamanho de vídeo no whatsapp",
        "comprimir vídeo para enviar no whatsapp",
        "deixar vídeo menor para whatsapp",
      ],
      title: "Comprimir vídeo para WhatsApp, grátis e no seu navegador",
      h1: "Comprimir vídeo para WhatsApp",
      blurb: "Alvo de 64 MB funciona em conexões lentas e rápidas",
      metaDescription:
        "Para comprimir vídeo para WhatsApp no seu navegador, use o alvo de 64 MB. Ele cabe no limite de vídeo também em conexões mais lentas. Sem envio e sem conta.",
      shortAnswer:
        "O WhatsApp envia vídeo como mídia de até 64 MB em conexão mais lenta e de até 100 MB em conexão mais rápida. Para comprimir vídeo para WhatsApp, mantenha o alvo de 64 MB e clique em Comprimir vídeo. Assim você envia vídeos grandes no WhatsApp em qualquer conexão.",
      actionLabel: "Comprimir vídeo",
      howItWorks: [
        "Escolha o vídeo que quer enviar. Seu navegador o lê, e nada vai para o WhatsApp ainda.",
        "O alvo de 64 MB é o menor dos dois limites de vídeo do WhatsApp, então segue o limite de tamanho de vídeo no WhatsApp para os dois tipos de conexão.",
        "A ferramenta define o bitrate a partir desse alvo e da duração do vídeo. Assim dá para deixar vídeo menor para WhatsApp sem passar do limite.",
        "Se o bitrate for baixo demais para uma imagem limpa, a resolução cai primeiro.",
        "O resultado é conferido com o alvo. Se estiver grande demais, um bitrate menor é testado. Depois, baixe o MP4.",
      ],
      facts: [
        {
          label: "WhatsApp: vídeo enviado como mídia em conexão mais rápida",
          value: "100 MB em 720p. Conferido em 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp: vídeo enviado como mídia em conexão mais lenta",
          value: "64 MB em 480p. Conferido em 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "WhatsApp: qualquer arquivo enviado como documento",
          value: "2 GB. Conferido em 2026-12-02",
          sourceUrl: "https://faq.whatsapp.com/453914586839706/?locale=en_US",
        },
        {
          label: "Alvo nesta página",
          value: "64 MB por padrão, o menor dos dois limites de vídeo do WhatsApp. Você pode digitar outro tamanho",
        },
        {
          label: "Formato de saída",
          value: "MP4 com vídeo H.264 e som AAC",
        },
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "2 GB no computador, 1 GB no celular",
        },
        {
          label: "Navegadores",
          value: "Chrome e Edge versão 94 ou posterior, Safari 16.4 ou posterior, Firefox 130 ou posterior no computador",
        },
      ],
      faqs: [
        {
          q: "Como enviar um vídeo grande no WhatsApp?",
          a: "Comprima para 64 MB e envie o MP4 como vídeo no WhatsApp. Um arquivo grande demais para o limite de vídeo pode ser enviado como documento, que aceita até 2 GB.",
        },
        {
          q: "Por que o alvo do WhatsApp é 64 MB?",
          a: "64 MB é o menor dos dois limites de vídeo do WhatsApp. O limite da conexão mais rápida é 100 MB e o da mais lenta é 64 MB, então um arquivo de 64 MB é enviado nas duas.",
        },
        {
          q: "Posso enviar um vídeo maior que 2 GB no WhatsApp?",
          a: "Não. Documentos do WhatsApp são limitados a 2 GB, então um vídeo maior precisa ser cortado em um trecho menor antes de ser enviado.",
        },
        {
          q: "Comprimir o vídeo envia ele para algum servidor?",
          a: "Não. A compressão roda no seu navegador. O MP4 só vai para o WhatsApp quando você o envia pelo seu celular ou computador.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Alvo de 64 MB",
          detail: "Da própria página de ajuda do WhatsApp",
        },
        {
          title: "MP4 na saída",
          detail: "Vídeo H.264, som AAC",
        },
      ],
    },
    {
      slug: "mp4-to-mp3",
      localSlug: "mp4-para-mp3",
      primaryKeyword: "mp4 para mp3",
      secondaryKeywords: [
        "extrair áudio de vídeo",
        "vídeo para mp3",
        "conversor de mp4 para mp3",
        "tirar mp3 de mp4",
      ],
      title: "Conversor de MP4 para MP3, grátis e sem envio",
      h1: "Converter MP4 para MP3",
      blurb: "Extrai a faixa de som em 192 kbps por padrão",
      metaDescription:
        "Converta MP4 para MP3 no seu navegador. A faixa de som é tirada do vídeo e salva como MP3 na qualidade que você escolher. Sem envio e sem conta.",
      shortAnswer:
        "Para converter MP4 para MP3 com este conversor, escolha o vídeo e clique em Converter para MP3. Você obtém MP3 a partir de MP4 em 192 kbps por padrão, e a parte de imagem é descartada.",
      actionLabel: "Converter para MP3",
      howItWorks: [
        "Escolha um MP4, MOV, WebM ou outro vídeo do seu dispositivo para converter vídeo para mp3.",
        "Para extrair áudio de vídeo, a ferramenta encontra a faixa de som dentro do arquivo e deixa a imagem de fora.",
        "Ela decodifica esse som e o codifica como MP3 na taxa de bits escolhida. O padrão é 192 kbps.",
        "Se o vídeo não tiver faixa de som, a ferramenta para e mostra um erro claro.",
        "Baixe o arquivo MP3.",
      ],
      facts: [
        {
          label: "Onde funciona",
          value: "No seu navegador, no seu dispositivo. Nada é enviado",
        },
        {
          label: "Formatos de entrada",
          value: "MP4, MOV, WebM e outros vídeos comuns",
        },
        {
          label: "Formato de saída",
          value: "MP3",
        },
        {
          label: "Opções de qualidade",
          value: "De 64 a 320 kbps. O padrão é 192 kbps",
        },
        {
          label: "Tamanho máximo do arquivo",
          value: "2 GB no computador, 1 GB no celular",
        },
        {
          label: "Navegadores",
          value: "Chrome e Edge versão 94 ou posterior, Firefox 130 ou posterior, Safari 26 ou posterior",
        },
      ],
      faqs: [
        {
          q: "Como obter áudio MP3 de um vídeo MP4?",
          a: "Escolha o MP4 nesta página e clique em Converter para MP3. O som é tirado do vídeo e salvo como um arquivo MP3 que você pode baixar.",
        },
        {
          q: "Converter MP4 para MP3 perde qualidade?",
          a: "Muitas vezes, um pouco. O som é decodificado e codificado de novo como MP3, o que acrescenta alguma perda. Escolher 320 kbps mantém mais detalhes, e o padrão é 192 kbps.",
        },
        {
          q: "O que acontece se meu vídeo não tiver som?",
          a: "A ferramenta mostra um erro claro em vez de criar um MP3, porque não há faixa de som para converter.",
        },
        {
          q: "Meu vídeo é enviado quando eu converto?",
          a: "Não. Seu navegador lê o vídeo e cria o MP3, então o arquivo fica no seu celular ou computador.",
        },
      ],
      strip: [
        {
          title: "Fica no seu dispositivo",
          detail: "Seu arquivo nunca é enviado",
        },
        {
          title: "Até 2 GB",
          detail: "No computador",
        },
        {
          title: "MP3 na saída",
          detail: "Pronto para baixar",
        },
      ],
      options: {
        bitrate: {
          label: "Qualidade do MP3",
          choices: {
            "64": "64 kbps, menor",
            "96": "96 kbps, pequeno",
            "128": "128 kbps, padrão",
            "192": "192 kbps, alta",
            "320": "320 kbps, melhor",
          },
        },
      },
    },
  ],
  limitPages: [
    {
      slug: "whatsapp-video-size-limit",
      localSlug: "limite-de-video-no-whatsapp",
      platform: "WhatsApp",
      primaryKeyword: "limite de vídeo no whatsapp",
      title: "Limite de vídeo no WhatsApp: 100 MB, 64 MB e 2 GB",
      h1: "Limite de vídeo no WhatsApp",
      metaDescription:
        "O limite de vídeo no WhatsApp é 100 MB em 720p em conexões rápidas e 64 MB em 480p nas lentas. Documentos podem ter até 2 GB. Com fonte e data.",
      shortAnswer:
        "O limite de vídeo no WhatsApp é de 100 MB em 720p em conexão mais rápida, e de 64 MB em 480p em conexão mais lenta. Qualquer arquivo enviado como documento pode ter até 2 GB.",
      tips: [
        "Comprima o vídeo para 64 MB. Esse tamanho passa em conexões lentas e rápidas.",
        "Corte o trecho que você precisa. Um clipe mais curto é um arquivo menor.",
        "Para manter a qualidade total, envie o vídeo como documento em vez de mídia. Documentos podem ter até 2 GB.",
      ],
      faqs: [
        {
          q: "Qual é o tamanho máximo de vídeo no WhatsApp?",
          a: "100 MB em 720p quando sua conexão é mais rápida, e 64 MB em 480p quando ela é mais lenta. Isso vale para vídeos enviados como mídia.",
        },
        {
          q: "Como enviar um vídeo longo no WhatsApp?",
          a: "Comprima para 64 MB ou corte para um clipe mais curto. Ou envie como documento, que o WhatsApp aceita até 2 GB.",
        },
        {
          q: "Por que o WhatsApp diminui a qualidade do meu vídeo?",
          a: "Vídeos enviados como mídia ficam limitados a 720p ou 480p, dependendo da sua conexão. Enviar o arquivo como documento o mantém como está.",
        },
        {
          q: "Qual é o limite de tamanho de documento no WhatsApp?",
          a: "2 GB para qualquer arquivo enviado como documento.",
        },
      ],
      rows: {
        whatsappVideoFast: {
          appliesTo: "Vídeo enviado como mídia em conexão mais rápida",
        },
        whatsappVideoSlow: {
          appliesTo: "Vídeo enviado como mídia em conexão mais lenta",
        },
        whatsappDocument: {
          appliesTo: "Qualquer arquivo enviado como documento",
        },
      },
      toolSlugs: ["compress-video-for-whatsapp", "compress-video-to-size"],
    },
    {
      slug: "gmail-attachment-size-limit",
      localSlug: "limite-de-anexo-do-gmail",
      platform: "Gmail",
      primaryKeyword: "limite de anexo do gmail",
      title: "Limite de anexo do Gmail: 25 MB por e-mail",
      h1: "Limite de anexo do Gmail",
      metaDescription:
        "O limite de anexo do Gmail é 25 MB para todos os anexos de um e-mail em contas pessoais. Arquivos maiores vão como links do Drive. Com fonte e data.",
      shortAnswer:
        "O limite de anexo do Gmail é de 25 MB em um e-mail de conta pessoal. Esse é o total de todos os anexos, e arquivos maiores são enviados como links do Google Drive.",
      tips: [
        "Comprima um vídeo para 18 MB. O e-mail acrescenta sobrecarga de codificação, então um arquivo exatamente em 25 MB ainda pode ser recusado.",
        "Comprima as fotos antes de anexá-las. Algumas fotos de celular em tamanho original podem encher 25 MB.",
        "Comprima o PDF para deixá-lo menor, ou envie os arquivos em e-mails separados.",
        "Para arquivos maiores, deixe o Gmail enviar um link do Google Drive em vez de anexo.",
      ],
      faqs: [
        {
          q: "Qual é o tamanho máximo de anexo no Gmail?",
          a: "25 MB para todos os anexos de um e-mail em uma conta pessoal do Gmail. Arquivos acima disso são enviados como links do Google Drive.",
        },
        {
          q: "O limite do Gmail é por arquivo ou por e-mail?",
          a: "Por e-mail. Os 25 MB são o total de todos os anexos da mensagem.",
        },
        {
          q: "Como enviar um vídeo maior que 25 MB no Gmail?",
          a: "Comprima para cerca de 18 MB com o compressor de vídeo, ou envie como link do Google Drive.",
        },
        {
          q: "Por que o Gmail diz que meu arquivo de 20 MB é grande demais?",
          a: "Os anexos ficam cerca de um terço maiores quando são codificados para e-mail, então mantenha o total bem abaixo de 25 MB.",
        },
      ],
      rows: {
        gmail: {
          appliesTo: "Todos os anexos de uma mensagem, contas pessoais",
          note: "Arquivos maiores são enviados como links do Google Drive.",
        },
      },
      toolSlugs: ["compress-video-to-size", "compress-image", "compress-pdf"],
    },
  ],
};

export default content;
