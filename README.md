# ACIC Proto

## English

### Overview

ACIC Proto is a hybrid mobile app prototype built with Ionic, Angular, Cordova, and Firebase Realtime Database. The app appears to support ACIC-related content and administration flows, including benefits, associates, jobs, events, news, satisfaction surveys, and an about page.

The project was generated from an Ionic starter and still contains some default metadata in `package.json`, `ionic.config.json`, and `config.xml`. The application behavior itself lives mainly under `src/app`.

### Tech Stack

- Ionic Angular 4 beta
- Angular 6
- Cordova with Android platform support
- Firebase JavaScript SDK 5
- Firebase Realtime Database
- Ionic Native plugins:
  - Status Bar
  - Splash Screen
  - Device
  - Ionic WebView
  - Ionic Keyboard
  - In App Browser

### Main Features

| Area | Description | Firebase path / external source |
| --- | --- | --- |
| Home | Main menu with buttons for news, associates, benefits, jobs, events, membership, about, and survey settings. | Local route navigation |
| Benefits | Lists, searches, creates, views, edits, and deletes benefit records. | `infos/` |
| Associates | Lists, searches, creates, views, edits, and deletes associate records. | `associados/` |
| Jobs | Lists, searches, creates, views, and marks job openings as filled by deleting them. | `empregos/` |
| Events | Lists, searches, creates, views, and deletes event records. | `eventos/` |
| News beta | Opens the ACIC news page in an in-app browser. | `http://portalacic.com.br/noticias` |
| News | Contains a Firebase-backed news list route, although the home menu links to News beta instead. | `noticias/` |
| Satisfaction survey | Opens Google Forms links for survey access and configuration/responses. | Google Forms |
| About | Static institutional text about ACIC. | Local page content |

### Firebase Data Model

The app initializes Firebase during Angular startup through `src/app/firebase-init.service.ts`. The service loads `src/assets/firebase-config.json` at runtime, and the page components then access the Realtime Database directly.

Expected collections and fields:

| Collection | Fields used by the app |
| --- | --- |
| `infos/` | `info_title`, `info_description` |
| `associados/` | `associado_nome`, `associado_razao`, `associado_email`, `associado_telefone`, `associado_cidade`, `associado_site` |
| `empregos/` | `emprego_cargo`, `emprego_empresa`, `emprego_remuneracao`, `emprego_descricao`, `emprego_telefone`, `emprego_email` |
| `eventos/` | `evento_titulo`, `evento_data`, `evento_hora`, `evento_local`, `evento_telefone`, `evento_precoAssociado`, `evento_descricao`, `evento_preco` |
| `noticias/` | `titulo`, `guid`, `pubDate` |

Security note: real Firebase configuration values must not be committed. Keep `src/assets/firebase-config.json` local only; it is ignored by Git. The repository includes `src/assets/firebase-config.example.json` as a template. Firebase web API keys are client identifiers, but database access must still be protected with proper Firebase Realtime Database rules and API key restrictions in Google Cloud/Firebase.

### Project Structure

```text
acic_proto/
  config.xml                    Cordova application configuration
  ionic.config.json             Ionic project configuration
  package.json                  npm scripts and dependencies
  angular.json                  Angular build configuration
  src/
    app/
      app.component.ts          App startup and platform UI initialization
      firebase-init.service.ts  Runtime Firebase config loading
      app-routing.module.ts     Main lazy-loaded route table
      home/                     Main menu page
      CadastroBeneficio/        Benefit list/create/detail/edit pages
      CadastroAssociado/        Associate list/create/detail/edit pages
      CadastroEmprego/          Job list/create/detail pages
      CadastroEvento/           Event list/create/detail pages
      PesquisaSatisfacao/       Survey links page
      noticia/                  Firebase-backed news list
      noticia-beta/             In-app browser news link
      sobre/                    About page
    assets/
      image/logo.png            App logo used by the UI
      firebase-config.example.json
                                Template for the ignored Firebase config file
  resources/                    Cordova icons and splash images
  platforms/android/            Generated Cordova Android platform
  plugins/                      Installed Cordova plugins
  e2e/                          Protractor end-to-end test scaffold
```

### Routes

| Route | Page |
| --- | --- |
| `/home` | Main menu |
| `/cadastroBeneficio` | Benefits list |
| `/create` | Create benefit |
| `/detail/:key` | Benefit detail |
| `/edit/:key` | Edit benefit |
| `/homeAssociado` | Associates list |
| `/createAssociado` | Create associate |
| `/detailAssociado/:key` | Associate detail |
| `/editAssociado/:key` | Edit associate |
| `/homeEmprego` | Jobs list |
| `/createEmprego` | Create job |
| `/detailEmprego/:key` | Job detail |
| `/homeEvento` | Events list |
| `/createEvento` | Create event |
| `/detailEvento/:key` | Event detail |
| `/homePesquisa` | Satisfaction survey links |
| `/Sobre` | About page |
| `/Noticia` | Firebase-backed news page |
| `/noticiaBeta` | External ACIC news page |

The empty route redirects to `/home`.

### Requirements

- Node.js and npm
- Ionic CLI, if you want to use Ionic/Cordova commands directly
- Android SDK/Android Studio, if you want to build or run the Android app
- Access to a Firebase project and its web app configuration

This is an older Angular/Ionic project. If modern Node.js versions fail during install or build, use an older Node.js LTS version compatible with Angular CLI 6.

### Install

```powershell
cd acic_proto
npm install
Copy-Item src\assets\firebase-config.example.json src\assets\firebase-config.json
```

The repository includes `package-lock.json` using lockfile version 1, so `npm install` will install the dependency set recorded for this project.

After copying `firebase-config.example.json`, fill `src/assets/firebase-config.json` with the Firebase web app configuration for your environment. This local file is ignored by Git and should not be committed.

### Run in the Browser

```bash
npm start
```

This runs:

```bash
ng serve
```

Then open the local URL printed by Angular CLI, usually `http://localhost:4200/`.

### Build

```bash
npm run build
```

This runs:

```bash
ng build
```

The web build output is generated by Angular according to `angular.json`.

### Test and Lint

```bash
npm test
npm run lint
npm run e2e
```

Available scripts:

| Command | Purpose |
| --- | --- |
| `npm start` | Starts the Angular development server |
| `npm run build` | Builds the Angular/Ionic app |
| `npm test` | Runs unit tests with Karma/Jasmine |
| `npm run lint` | Runs TSLint |
| `npm run e2e` | Runs Protractor end-to-end tests |

### Android Build

The project already contains a Cordova Android platform under `platforms/android` and declares Android in `config.xml`.

Typical Ionic/Cordova commands:

```bash
ionic cordova prepare android
ionic cordova build android
ionic cordova run android
```

If the Ionic CLI is not installed globally, install it or use the CLI setup preferred by your environment.

### News Import Script

`converte.js` imports RSS items into the Firebase `noticias/` collection. It no longer contains Firebase credentials. Set the required environment variables before running it:

```cmd
set FIREBASE_API_KEY=your-api-key
set FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
set FIREBASE_DATABASE_URL=https://your-project.firebaseio.com
set FIREBASE_PROJECT_ID=your-project
set FIREBASE_STORAGE_BUCKET=your-project.appspot.com
set FIREBASE_MESSAGING_SENDER_ID=your-sender-id
node converte.js
```

Use the PowerShell form if you are running the script from PowerShell:

```powershell
$env:FIREBASE_API_KEY = "your-api-key"
$env:FIREBASE_AUTH_DOMAIN = "your-project.firebaseapp.com"
$env:FIREBASE_DATABASE_URL = "https://your-project.firebaseio.com"
$env:FIREBASE_PROJECT_ID = "your-project"
$env:FIREBASE_STORAGE_BUCKET = "your-project.appspot.com"
$env:FIREBASE_MESSAGING_SENDER_ID = "your-sender-id"
node converte.js
```

### Development Notes

- Source pages are under `src/app`; generated Cordova output is under `platforms/` and `plugins/`.
- Firebase is initialized from the ignored runtime file `src/assets/firebase-config.json`.
- Firebase is accessed directly from page components with `firebase.database().ref(...)`.
- List pages convert Firebase snapshots to arrays and attach each Firebase key as `item.key`.
- Search bars filter local arrays loaded from Firebase.
- Create pages use Angular reactive forms and write records with `push().set(...)`.
- Detail pages read individual records by route parameter `:key`.
- Delete actions remove records directly from Firebase after a confirmation alert.

### Security Remediation

The previously committed Firebase key should be treated as exposed because GitHub already detected it. In Firebase/Google Cloud, rotate or replace that key if possible, restrict the new key to the expected app/package/domain, review Realtime Database rules, and consider removing the old value from Git history if the repository is public or shared.

### Known Maintenance Items

- `package.json`, `ionic.config.json`, and `config.xml` still use starter metadata such as `ionic-firebase-crud`, `MyApp`, and `io.ionic.starter`. Update these before publishing.
- Several pages import Firebase as `Firebase` while `firebase-init.service.ts` imports `firebase`. This can break on case-sensitive file systems.
- `HomeEmpregoPage` and `HomeEventoPage` contain edit navigation methods for `/editEmprego/:key` and `/editEvento/:key`, but those routes and edit pages are not currently registered in `app-routing.module.ts`.
- `EditAssociadoPage` redirects to `/detail-associado/:key` after saving, but the registered route is `/detailAssociado/:key`.
- `DetailEmpregoPage` displays `empregoo_remuneracao`, while the create form writes `emprego_remuneracao`.
- `NoticiaBetaPage` opens InAppBrowser with target `_blanck`; the usual target is `_blank` or `_system`.
- `platforms/` and `plugins/` are generated Cordova directories. Keep them committed only if this repository intentionally tracks generated mobile platform output.

### License

This project includes an MIT license in `LICENSE`.

---

## Português Brasileiro

### Visão Geral

ACIC Proto é um protótipo de aplicativo móvel híbrido criado com Ionic, Angular, Cordova e Firebase Realtime Database. O app parece apoiar conteúdos e fluxos administrativos relacionados à ACIC, incluindo benefícios, associados, empregos, eventos, notícias, pesquisas de satisfação e uma página institucional.

O projeto foi gerado a partir de um starter do Ionic e ainda contém alguns metadados padrão em `package.json`, `ionic.config.json` e `config.xml`. O comportamento real da aplicação está principalmente em `src/app`.

### Stack Técnica

- Ionic Angular 4 beta
- Angular 6
- Cordova com suporte à plataforma Android
- Firebase JavaScript SDK 5
- Firebase Realtime Database
- Plugins Ionic Native:
  - Status Bar
  - Splash Screen
  - Device
  - Ionic WebView
  - Ionic Keyboard
  - In App Browser

### Funcionalidades Principais

| Área | Descrição | Caminho Firebase / fonte externa |
| --- | --- | --- |
| Home | Menu principal com botões para notícias, associados, benefícios, empregos, eventos, associação, sobre e configurações de pesquisa. | Navegação local por rotas |
| Benefícios | Lista, pesquisa, cria, visualiza, edita e exclui registros de benefícios. | `infos/` |
| Associados | Lista, pesquisa, cria, visualiza, edita e exclui registros de associados. | `associados/` |
| Empregos | Lista, pesquisa, cria, visualiza e marca vagas como preenchidas ao excluí-las. | `empregos/` |
| Eventos | Lista, pesquisa, cria, visualiza e exclui registros de eventos. | `eventos/` |
| Notícia beta | Abre a página de notícias da ACIC em um navegador interno. | `http://portalacic.com.br/noticias` |
| Notícias | Contém uma rota de notícias baseada no Firebase, embora o menu inicial aponte para Notícia beta. | `noticias/` |
| Pesquisa de satisfação | Abre links do Google Forms para acesso à pesquisa e configuração/respostas. | Google Forms |
| Sobre | Conteúdo institucional estático sobre a ACIC. | Conteúdo local da página |

### Modelo de Dados no Firebase

O app inicializa o Firebase durante a inicialização do Angular por meio de `src/app/firebase-init.service.ts`. O serviço carrega `src/assets/firebase-config.json` em tempo de execução, e os componentes de página então acessam o Realtime Database diretamente.

Coleções e campos esperados:

| Coleção | Campos usados pelo app |
| --- | --- |
| `infos/` | `info_title`, `info_description` |
| `associados/` | `associado_nome`, `associado_razao`, `associado_email`, `associado_telefone`, `associado_cidade`, `associado_site` |
| `empregos/` | `emprego_cargo`, `emprego_empresa`, `emprego_remuneracao`, `emprego_descricao`, `emprego_telefone`, `emprego_email` |
| `eventos/` | `evento_titulo`, `evento_data`, `evento_hora`, `evento_local`, `evento_telefone`, `evento_precoAssociado`, `evento_descricao`, `evento_preco` |
| `noticias/` | `titulo`, `guid`, `pubDate` |

Nota de segurança: valores reais de configuração do Firebase não devem ser versionados. Mantenha `src/assets/firebase-config.json` apenas localmente; ele é ignorado pelo Git. O repositório inclui `src/assets/firebase-config.example.json` como modelo. Chaves web do Firebase são identificadores de cliente, mas o acesso ao banco ainda precisa ser protegido por regras adequadas do Firebase Realtime Database e por restrições da chave no Google Cloud/Firebase.

### Estrutura do Projeto

```text
acic_proto/
  config.xml                    Configuração Cordova da aplicação
  ionic.config.json             Configuração do projeto Ionic
  package.json                  Scripts npm e dependências
  angular.json                  Configuração de build do Angular
  src/
    app/
      app.component.ts          Inicialização do app e da interface da plataforma
      firebase-init.service.ts  Carregamento da configuração Firebase em tempo de execução
      app-routing.module.ts     Tabela principal de rotas lazy-loaded
      home/                     Página de menu principal
      CadastroBeneficio/        Páginas de lista/criação/detalhe/edição de benefícios
      CadastroAssociado/        Páginas de lista/criação/detalhe/edição de associados
      CadastroEmprego/          Páginas de lista/criação/detalhe de empregos
      CadastroEvento/           Páginas de lista/criação/detalhe de eventos
      PesquisaSatisfacao/       Página com links da pesquisa
      noticia/                  Lista de notícias baseada no Firebase
      noticia-beta/             Link externo de notícias via navegador interno
      sobre/                    Página Sobre
    assets/
      image/logo.png            Logo usado pela interface
      firebase-config.example.json
                                Modelo para o arquivo Firebase ignorado pelo Git
  resources/                    Ícones e splash screens do Cordova
  platforms/android/            Plataforma Android gerada pelo Cordova
  plugins/                      Plugins Cordova instalados
  e2e/                          Estrutura de testes end-to-end com Protractor
```

### Rotas

| Rota | Página |
| --- | --- |
| `/home` | Menu principal |
| `/cadastroBeneficio` | Lista de benefícios |
| `/create` | Criar benefício |
| `/detail/:key` | Detalhe de benefício |
| `/edit/:key` | Editar benefício |
| `/homeAssociado` | Lista de associados |
| `/createAssociado` | Criar associado |
| `/detailAssociado/:key` | Detalhe de associado |
| `/editAssociado/:key` | Editar associado |
| `/homeEmprego` | Lista de empregos |
| `/createEmprego` | Criar emprego |
| `/detailEmprego/:key` | Detalhe de emprego |
| `/homeEvento` | Lista de eventos |
| `/createEvento` | Criar evento |
| `/detailEvento/:key` | Detalhe de evento |
| `/homePesquisa` | Links da pesquisa de satisfação |
| `/Sobre` | Página Sobre |
| `/Noticia` | Página de notícias baseada no Firebase |
| `/noticiaBeta` | Página externa de notícias da ACIC |

A rota vazia redireciona para `/home`.

### Requisitos

- Node.js e npm
- Ionic CLI, caso você queira usar comandos Ionic/Cordova diretamente
- Android SDK/Android Studio, caso queira compilar ou executar o app Android
- Acesso a um projeto Firebase e à configuração web do app

Este é um projeto Angular/Ionic antigo. Se versões modernas do Node.js falharem na instalação ou build, use uma versão LTS mais antiga compatível com Angular CLI 6.

### Instalação

```powershell
cd acic_proto
npm install
Copy-Item src\assets\firebase-config.example.json src\assets\firebase-config.json
```

O repositório inclui `package-lock.json` com lockfile versão 1, então `npm install` instalará o conjunto de dependências registrado para este projeto.

Depois de copiar `firebase-config.example.json`, preencha `src/assets/firebase-config.json` com a configuração web do Firebase para o seu ambiente. Esse arquivo local é ignorado pelo Git e não deve ser versionado.

### Executar no Navegador

```bash
npm start
```

Esse comando executa:

```bash
ng serve
```

Depois, abra a URL local exibida pelo Angular CLI, normalmente `http://localhost:4200/`.

### Build

```bash
npm run build
```

Esse comando executa:

```bash
ng build
```

A saída do build web é gerada pelo Angular de acordo com `angular.json`.

### Testes e Lint

```bash
npm test
npm run lint
npm run e2e
```

Scripts disponíveis:

| Comando | Finalidade |
| --- | --- |
| `npm start` | Inicia o servidor de desenvolvimento do Angular |
| `npm run build` | Compila o app Angular/Ionic |
| `npm test` | Executa testes unitários com Karma/Jasmine |
| `npm run lint` | Executa TSLint |
| `npm run e2e` | Executa testes end-to-end com Protractor |

### Build Android

O projeto já contém uma plataforma Android Cordova em `platforms/android` e declara Android em `config.xml`.

Comandos Ionic/Cordova típicos:

```bash
ionic cordova prepare android
ionic cordova build android
ionic cordova run android
```

Se o Ionic CLI não estiver instalado globalmente, instale-o ou use a configuração de CLI preferida no seu ambiente.

### Script de Importação de Notícias

`converte.js` importa itens RSS para a coleção Firebase `noticias/`. Ele não contém mais credenciais Firebase. Defina as variáveis de ambiente necessárias antes de executá-lo:

```cmd
set FIREBASE_API_KEY=sua-api-key
set FIREBASE_AUTH_DOMAIN=seu-projeto.firebaseapp.com
set FIREBASE_DATABASE_URL=https://seu-projeto.firebaseio.com
set FIREBASE_PROJECT_ID=seu-projeto
set FIREBASE_STORAGE_BUCKET=seu-projeto.appspot.com
set FIREBASE_MESSAGING_SENDER_ID=seu-sender-id
node converte.js
```

Use a forma PowerShell se estiver executando o script pelo PowerShell:

```powershell
$env:FIREBASE_API_KEY = "sua-api-key"
$env:FIREBASE_AUTH_DOMAIN = "seu-projeto.firebaseapp.com"
$env:FIREBASE_DATABASE_URL = "https://seu-projeto.firebaseio.com"
$env:FIREBASE_PROJECT_ID = "seu-projeto"
$env:FIREBASE_STORAGE_BUCKET = "seu-projeto.appspot.com"
$env:FIREBASE_MESSAGING_SENDER_ID = "seu-sender-id"
node converte.js
```

### Notas de Desenvolvimento

- As páginas fonte ficam em `src/app`; a saída gerada pelo Cordova fica em `platforms/` e `plugins/`.
- O Firebase é inicializado a partir do arquivo local ignorado `src/assets/firebase-config.json`.
- O Firebase é acessado diretamente nos componentes de página com `firebase.database().ref(...)`.
- As páginas de lista convertem snapshots do Firebase em arrays e adicionam a chave Firebase como `item.key`.
- As barras de pesquisa filtram arrays locais carregados do Firebase.
- As páginas de criação usam formulários reativos do Angular e gravam registros com `push().set(...)`.
- As páginas de detalhe leem registros individuais pelo parâmetro de rota `:key`.
- As ações de exclusão removem registros diretamente do Firebase após um alerta de confirmação.

### Correção de Segurança

A chave Firebase versionada anteriormente deve ser tratada como exposta porque o GitHub já a detectou. No Firebase/Google Cloud, rotacione ou substitua essa chave se possível, restrinja a nova chave ao app/pacote/domínio esperado, revise as regras do Realtime Database e considere remover o valor antigo do histórico Git se o repositório for público ou compartilhado.

### Itens Conhecidos de Manutenção

- `package.json`, `ionic.config.json` e `config.xml` ainda usam metadados do starter, como `ionic-firebase-crud`, `MyApp` e `io.ionic.starter`. Atualize esses valores antes de publicar.
- Várias páginas importam Firebase como `Firebase`, enquanto `firebase-init.service.ts` importa `firebase`. Isso pode quebrar em sistemas de arquivos sensíveis a maiúsculas/minúsculas.
- `HomeEmpregoPage` e `HomeEventoPage` contêm métodos de navegação para edição em `/editEmprego/:key` e `/editEvento/:key`, mas essas rotas e páginas de edição não estão registradas em `app-routing.module.ts`.
- `EditAssociadoPage` redireciona para `/detail-associado/:key` depois de salvar, mas a rota registrada é `/detailAssociado/:key`.
- `DetailEmpregoPage` exibe `empregoo_remuneracao`, enquanto o formulário de criação grava `emprego_remuneracao`.
- `NoticiaBetaPage` abre o InAppBrowser com o alvo `_blanck`; o alvo usual é `_blank` ou `_system`.
- `platforms/` e `plugins/` são diretórios gerados pelo Cordova. Mantenha-os versionados apenas se este repositório pretende rastrear a saída gerada da plataforma móvel.

### Licença

Este projeto inclui uma licença MIT em `LICENSE`.
