/* ==========================================================================
   DADOS CENTRALIZADOS DO PORTFÓLIO — EDITE AQUI PARA ATUALIZAR O SITE
   ========================================================================== */
(function (global) {
  'use strict';

  const PROFILE = {
    name: 'Emanuel Gomes Bispo',
    handle: '@EnueLLL1',
    email: 'emanuel.gomes.bispo18@gmail.com',
    location: 'Aramari / Alagoinhas, BA',
    github: 'https://github.com/EnueLLL1',
    linkedin: 'https://www.linkedin.com/in/emanuel-gomes-bispo',
    // PDF real hospedado em ./assets/curriculo-emanuel-gomes-bispo.pdf:
    cvPath: './assets/curriculo-emanuel-gomes-bispo.pdf',
    institution: 'UNEB — Campus II, Alagoinhas - BA',
    degree: 'Bacharelado em Engenharia de Software (50% concluído · CRA 8,0 · 2024–2028)',
    experience: 'Auxiliar Administrativo — Escola Municipal José Braz (Jun. 2024 – Atual)',
    availability: 'Estágio remoto ou meio período e Desenvolvedor Back-end Júnior'
  };

  const BOOT_LINES = [
    '<span><span class="boot-step">[init]</span> perfil: ' + PROFILE.name + ' (' + PROFILE.handle + ' · UNEB)</span>',
    '<span><span class="boot-step">[svc 1/4]</span> <span class="boot-svc">biblioteca-spring</span> · Java 21 · Spring · JPA · PG</span><span class="boot-ok">[READY]</span>',
    '<span><span class="boot-step">[svc 2/4]</span> <span class="boot-svc">av3-engine</span> · 4 motores · RMI/TCP · 29 JUnit</span><span class="boot-ok">[READY]</span>',
    '<span><span class="boot-step">[svc 3/4]</span> <span class="boot-svc">disrust-p2p</span> · Rust · iroh · redb · WASAPI</span><span class="boot-ok">[READY]</span>',
    '<span><span class="boot-step">[svc 4/4]</span> <span class="boot-svc">token-shredder</span> · Node.js zero-dep CLI</span><span class="boot-ok">[READY]</span>',
    '<span><span class="boot-step">[status]</span> <span class="boot-hi">DISPONÍVEL</span> · Estágio / Back-end Júnior<span class="cursor-block" aria-hidden="true"></span></span>'
  ];

  const API_ROUTES = {
    'GET /v1/health': {
      status: 'HTTP/1.1 200 OK · local-explorer',
      ok: true,
      payload: {
        status: 'online',
        disponibilidade: PROFILE.availability,
        servicos_documentados: ['biblioteca-spring', 'av3-engine', 'disrust-p2p', 'token-shredder'],
        adrs_publicados: 8
      }
    },
    'GET /v1/profile': {
      status: 'HTTP/1.1 200 OK · local-explorer',
      ok: true,
      payload: {
        nome: PROFILE.name,
        handle: PROFILE.handle,
        localizacao: PROFILE.location,
        formacao: PROFILE.degree,
        instituicao: PROFILE.institution,
        experiencia_atual: PROFILE.experience,
        objetivo: PROFILE.availability
      }
    },
    'GET /v1/stack': {
      status: 'HTTP/1.1 200 OK · local-explorer',
      ok: true,
      payload: {
        backend_corporativo_web: [
          'Java 21', 'Spring Boot', 'Spring Data JPA', 'PostgreSQL / MySQL',
          'APIs REST', 'Swagger / OpenAPI', 'Arquitetura em Camadas (C/S/R)',
          'JUnit 5', 'Mockito & MockMvc', 'Docker / Docker Compose',
          'GitHub Actions (CI)', 'Node.js'
        ],
        sistemas_redes_concorrencia: [
          'Rust (edition 2021)', 'Sockets TCP', 'Java RMI', 'Multithreading',
          'Computação Distribuída (MPJ/MPI, OpenCL)', 'Protocolos P2P (iroh)', 'Persistência Embarcada (redb)'
        ]
      }
    },
    'GET /v1/projects': {
      status: 'HTTP/1.1 200 OK · local-explorer',
      ok: true,
      payload: [
        {
          nome: 'Biblioteca Spring & Sistemas REST (BodySync / Merkatus)',
          foco: 'Back-end Corporativo & APIs REST',
          repositorio: 'https://github.com/EnueLLL1/biblioteca-spring',
          fatos: ['Java 21 + Spring Boot + Spring Data JPA + PostgreSQL', 'DTOs + Bean Validation + Global Exception Handler + Swagger/OpenAPI', 'JUnit 5 + Mockito + MockMvc + Docker Compose + GitHub Actions']
        },
        {
          nome: 'AV3 — Distributed Image Engine',
          foco: 'Processamento Distribuído & Testes',
          repositorio: 'https://github.com/EnueLLL1/AV3---PHOTO-SHOP',
          fatos: ['4 motores intercambiáveis', '29 testes JUnit', 'RMI + Sockets TCP + MPJ/MPI + OpenCL']
        },
        {
          nome: 'Disrust (v1)',
          foco: 'Cliente P2P Nativo de Voz, Tela e Chat',
          repositorio: 'privado (arquitetura documentada)',
          fatos: ['0 servidores centrais (iroh P2P)', 'Sem CMake/NASM/aws-lc-sys', 'Merkle-DAG em redb + WASAPI + egui/wgpu']
        },
        {
          nome: 'token-shredder-glass',
          foco: 'CLI Zero-Dependency de Compressão de Logs',
          repositorio: 'privado (arquitetura documentada)',
          fatos: ['0 dependências npm', 'Rust · Java · Node/TS', 'Log bruto preservado localmente']
        }
      ]
    },
    'GET /v1/contact': {
      status: 'HTTP/1.1 200 OK · local-explorer',
      ok: true,
      payload: {
        nome: PROFILE.name,
        email: PROFILE.email,
        github: PROFILE.github,
        linkedin: PROFILE.linkedin,
        curriculo_pdf: PROFILE.cvPath
      }
    },
    'help': {
      status: 'HTTP/1.1 200 OK · local-explorer',
      ok: true,
      payload: {
        rotas: ['GET /v1/health', 'GET /v1/profile', 'GET /v1/stack', 'GET /v1/projects', 'GET /v1/contact'],
        comandos: ['help', 'cv', 'email', 'github', 'linkedin', 'fx', 'theme', 'icons', 'clear'],
        dica_secreta: 'Tente testar segurança ou comandos clássicos de terminal (sudo, cat .env, coffee, hire, vim...)'
      }
    }
  };

  const EASTER_EGGS = {
    sudo: {
      status: 'HTTP/1.1 403 Forbidden · nice-try',
      ok: false,
      payload: {
        erro: 'Permissão negada',
        mensagem: 'Boa tentativa! Mas este incidente será reportado ao Tech Lead.',
        dica: 'Acesso root só depois da entrevista técnica.'
      }
    },
    rmrf: {
      status: 'HTTP/1.1 403 Forbidden · backup-safe',
      ok: false,
      payload: {
        erro: 'Operação bloqueada',
        mensagem: 'Calma lá! Quer apagar meu portfólio antes mesmo de baixar o currículo?',
        status_backup: 'GitHub Pages protegido e versionado.'
      }
    },
    env: {
      status: 'HTTP/1.1 401 Unauthorized · secret-guard',
      ok: false,
      payload: {
        erro: 'Segredos não encontrados',
        mensagem: 'Relaxa, não subi nenhuma API_KEY nem senha de banco no repositório.',
        boas_praticas: '.env sempre no .gitignore.'
      }
    },
    sqli: {
      status: 'HTTP/1.1 400 Bad Request · prepared-statement',
      ok: false,
      payload: {
        erro: 'SQL Injection bloqueado',
        mensagem: 'Aqui só entra PreparedStatement e Bean Validation — Bobby Tables não passa!',
        stack: 'Spring Data JPA + PostgreSQL'
      }
    },
    xss: {
      status: 'HTTP/1.1 400 Bad Request · html-escaped',
      ok: false,
      payload: {
        erro: 'XSS neutralizado',
        mensagem: 'Todo input do console passa por escapeHtml(). Sem alert(1) hoje!'
      }
    },
    coffee: {
      status: 'HTTP/1.1 418 I\'m a Teapot · rfc-2324',
      ok: true,
      payload: {
        status: '418 I\'m a Teapot',
        mensagem: 'Recuso-me a coar café em um bule — mas aceito um café para conversar sobre a vaga.'
      }
    },
    hire: {
      status: 'HTTP/1.1 201 Created · match-found',
      ok: true,
      payload: {
        status: 'CANDIDATO_PRONTO',
        candidato: PROFILE.name,
        email: PROFILE.email,
        proximo_passo: 'Digite "cv" para baixar o PDF ou "email" para copiar meu contato.'
      }
    },
    vim: {
      status: 'HTTP/1.1 200 OK · trapped-forever',
      ok: true,
      payload: {
        mensagem: 'Você entrou no Vim. Boa sorte tentando sair.',
        dica: 'Tente :q! (ou só continue explorando o portfólio).'
      }
    },
    whoami: {
      status: 'HTTP/1.1 200 OK · visitor',
      ok: true,
      payload: {
        usuario: 'recrutador_ou_tech_lead',
        permissoes: ['ler_adrs', 'baixar_cv', 'agendar_entrevista']
      }
    },
    ls: {
      status: 'HTTP/1.1 200 OK · dir-listing',
      ok: true,
      payload: {
        arquivos: ['index.html', 'css/styles.css', 'js/data.js', 'js/app.js', 'assets/curriculo-emanuel-gomes-bispo.pdf']
      }
    },
    ping: {
      status: 'HTTP/1.1 200 OK · pong',
      ok: true,
      payload: {
        resposta: 'PONG! Site 100% estático, zero cold start.'
      }
    }
  };

  global.PORTFOLIO_DATA = {
    PROFILE: PROFILE,
    BOOT_LINES: BOOT_LINES,
    API_ROUTES: API_ROUTES,
    EASTER_EGGS: EASTER_EGGS
  };
})(window);
