# 🧠 LifeShift - Plataforma Inteligente de Requalificação Profissional

<div align="center">

![React Native](https://img.shields.io/badge/React%20Native-0.81.2-61DAFB?style=for-the-badge&logo=react)
![Expo](https://img.shields.io/badge/Expo-54.0.25-000020?style=for-the-badge&logo=expo)
![Firebase](https://img.shields.io/badge/Firebase-12.6.0-FFA500?style=for-the-badge&logo=firebase)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9.2-3178C6?style=for-the-badge&logo=typescript)
![License](https://img.shields.io/badge/License-MIT-yellow?style=for-the-badge)

</div>

---

## 👥 Integrantes

- Gabriel Santos Jablonski - RM: 555452
- Gustavo Lopes Santos da Silva - RM: 556859
- Renato de Freitas David Campiteli - RM: 555627

---
## Link para o vídeo demonstrando as funcionalidades do aplicativo
[Link](https://youtu.be/jBF14uRcucU)

---

## 🎯 Sobre o Projeto

**LifeShift** é uma plataforma mobile inteligente desenvolvida para apoiar pessoas na **requalificação profissional** e **transição de carreira**, utilizando **Inteligência Artificial (IA)** para criar trilhas personalizadas de aprendizado de forma **acessível e inclusiva**.

Criado como solução para a **Global Solution FIAP 2025/2** com o tema *"O Futuro do Trabalho: Educação, Inclusão e Tecnologia"*, o LifeShift atende uma necessidade crescente no mercado contemporâneo: ajudar profissionais em diferentes estágios de suas carreiras a se adaptarem às novas demandas tecnológicas e sociais do mundo do trabalho.

---

## 🎯 Propósito e Objetivo

O propósito central do **LifeShift** é **democratizar o acesso à requalificação profissional**, permitindo que qualquer pessoa — independentemente de sua área de formação, idade ou condição social — possa planejar uma mudança de carreira de forma **estruturada**, **guiada** e **acessível**.

### Objetivos Principais:

✅ **Personalização via IA Generativa**: Através do Google Generative AI, o sistema gera um plano de estudos de **6 meses totalmente personalizado** com base em:
- Profissão atual do usuário
- Profissão desejada
- Habilidades já existentes
- Nível de experiência

✅ **Cursos Reais e Acessíveis**: O plano inclui sugestões de cursos verificados de plataformas reconhecidas como **Udemy**, **Coursera** e **LinkedIn Learning**

✅ **Experiência Segura**: Autenticação moderna e segura através de **OAuth2 com Google Login** integrado ao Firebase

✅ **Acesso Ubíquo**: Aplicativo mobile nativo para iOS e Android, permitindo acesso em qualquer lugar e hora

✅ **Histórico e Persistência**: Salvamento automático de planos no Firebase para acesso futuro

---

## ⚙️ Como Funciona

### 1️⃣ **Login Seguro com Google (Firebase Authentication)**
O usuário acessa o aplicativo de forma simples e segura usando sua conta Google, garantindo autenticação moderna e padronizada.

```
Usuário → Login Google → Firebase Auth → Sessão Autenticada
```

### 2️⃣ **Preenchimento do Perfil Profissional**
O usuário informa através de um formulário interativo:
- 👔 Profissão atual
- 🎯 Profissão desejada
- 💡 Habilidades atuais
- 📊 Nível de experiência

### 3️⃣ **Geração de Plano com IA (Google Generative AI)**
O sistema envia essas informações para o Google Generative AI, que:
- Analisa os dados fornecidos
- Retorna um plano personalizado de requalificação
- Estrutura mês a mês com:
  - 📚 Curso sugerido
  - 🎓 Plataforma de aprendizado
  - 🔗 Link de acesso direto

### 4️⃣ **Sugestões Reais e Verificáveis**
A IA é instruída para gerar apenas cursos reais e acessíveis, com links válidos para cada plataforma — garantindo que todos os resultados sejam **atualizados e funcionais**.

### 5️⃣ **Visualização e Histórico**
O usuário visualiza seu plano em uma interface mobile intuitiva, podendo:
- 💾 Salvar planos no Firebase
- 📖 Revisar planos anteriores
- 📑 Consultar histórico completo
- 🔄 Gerar novos planos quando desejar

### 6️⃣ **Otimização e Desempenho**
O aplicativo utiliza:
- 🚀 **Firestore** para armazenamento em tempo real
- ⚡ **React Navigation** para transições fluidas
- 🔄 **Axios** para requisições otimizadas

---

## 🧩 Recursos Técnicos

### Frontend e Framework
- **Linguagem**: TypeScript
- **Framework**: React Native
- **Runtime**: Expo 54.0.25
- **Padrão Arquitetural**: Screens-based Navigation

### Autenticação e Backend
- **Authentication**: Firebase Authentication (Google OAuth2)
- **Database**: Firebase Firestore
- **Storage**: Firebase Cloud Storage
- **IA**: Google Generative AI API

### Requisições e Comunicação
- **HTTP Client**: Axios 1.13.2
- **API Communication**: REST

### Navegação
- **Navigation Library**: React Navigation
  - Bottom Tabs: @react-navigation/bottom-tabs
  - Stack Navigation: @react-navigation/stack
  - Native: @react-navigation/native

### UI e Componentes
- **Ícones**: @expo/vector-icons (Ionicons)
- **Safe Area**: react-native-safe-area-context
- **Componentes Nativos**: react-native-screens

### Desenvolvimento
- **Linguagem de Tipagem**: TypeScript 5.9.2
- **React Version**: 19.1.0
- **React DOM**: 19.1.0

---

## 🚀 Instalação e Setup

### Pré-requisitos

Antes de começar, certifique-se de ter instalado:

- **Node.js 18+** e **npm** ou **yarn**
- **Expo CLI** (`npm install -g expo-cli`)
- **Git**
- Uma conta no **Google Cloud Console** (para configurar OAuth2)
- Uma conta no **Firebase Console**

### 1. Clone o Repositório

```bash
git clone https://github.com/FIAP-MOBILE/global-solution-lifeshift.git
cd global-solution-lifeshift
```

### 2. Instale as Dependências

```bash
npm install
```

Ou com yarn:

```bash
yarn install
```

### 3. Configure as Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto com as seguintes variáveis:

```env
# Firebase Configuration
EXPO_PUBLIC_FIREBASE_API_KEY=seu_firebase_api_key_aqui
EXPO_PUBLIC_FIREBASE_AUTH_DOMAIN=seu_firebase_auth_domain.firebaseapp.com
EXPO_PUBLIC_FIREBASE_PROJECT_ID=seu_firebase_project_id
EXPO_PUBLIC_FIREBASE_STORAGE_BUCKET=seu_firebase_storage_bucket.appspot.com
EXPO_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=seu_firebase_messaging_sender_id
EXPO_PUBLIC_FIREBASE_APP_ID=seu_firebase_app_id
```

### 4. Configure o Firebase

1. Acesse [Firebase Console](https://console.firebase.google.com/)
2. Crie um novo projeto ou use um existente
3. Ative **Firebase Authentication** com Google OAuth
4. Crie um banco de dados **Firestore** em modo de teste
5. Copie as credenciais para o arquivo `.env`

### 5. Configure o Google Generative AI

1. Acesse [Google AI Studio](https://aistudio.google.com/)
2. Gere uma chave de API
3. Configure a chave no arquivo `firebaseConfig.ts` ou como variável de ambiente

### 6. Inicie o Projeto

#### Usando Expo CLI

```bash
# Inicia o Metro Bundler (selecionador de plataforma)
npm start

# Ou pressione 'a' para Android, 'i' para iOS, 'w' para Web
```

#### Para Plataforma Específica

```bash
# Android
npm run android

# iOS (macOS apenas)
npm run ios

# Web
npm run web
```

### 7. Acesse o Aplicativo

- **Android**: Um emulador Android será aberto automaticamente, ou você pode usar um dispositivo físico com o Expo Go
- **iOS**: Um simulador iOS será aberto automaticamente
- **Web**: Acesse `http://localhost:19006` em seu navegador

---

## 🎉 Conclusão

## 🌍 Impacto Social

O **LifeShift** busca impactar positivamente o cenário da educação e empregabilidade no Brasil e no mundo, oferecendo uma solução que une **tecnologia acessível**, **IA generativa** e **inclusão digital**.

A proposta reforça o compromisso com os **Objetivos de Desenvolvimento Sustentável (ODS)** da ONU:

| ODS | Descrição | Aplicação no LifeShift |
|-----|-----------|------------------------|
| 🎓 **ODS 4** | Educação de Qualidade | Garantir educação inclusiva e equitativa de qualidade através de recomendações personalizadas |
| 💼 **ODS 8** | Trabalho Decente e Crescimento Econômico | Promover emprego pleno e produtivo facilitando requalificação profissional |
| 🤝 **ODS 10** | Redução das Desigualdades | Promover inclusão social e econômica democratizando o acesso ao conhecimento |

---

## 📦 Dependências Principais

| Dependência | Versão | Propósito |
|-------------|--------|----------|
| React Native | 0.81.2 | Framework mobile |
| Expo | 54.0.25 | Plataforma de desenvolvimento |
| Firebase | 12.6.0 | Backend e autenticação |
| React Navigation | 7.x | Navegação entre telas |
| Axios | 1.13.2 | Requisições HTTP |
| TypeScript | 5.9.2 | Tipagem estática |
| @expo/vector-icons | 15.0.3 | Ícones da aplicação |

---

## 🎉 Conclusão

O **LifeShift** é mais do que uma aplicação — é uma **ferramenta de impacto social e educacional**.

A solução combina **Inteligência Artificial**, **arquitetura mobile-first** e **inclusão digital** para promover educação acessível, trabalho digno e crescimento pessoal.

Com sua abordagem centrada no usuário e seu compromisso com os valores da **Global Solution FIAP**, o LifeShift se destaca como um exemplo de como a tecnologia pode ser usada para **transformar vidas e construir o futuro do trabalho**.

---
