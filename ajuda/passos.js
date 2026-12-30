/* ajuda/passos.js — a BASE dos passos (ProperCare-backlog#256 + #326): Treinamentos, o ▶ guia na tela e o assistente leem daqui.
   Formato: a linha seguinte é "window.AJUDA_BASE = " + um JSON válido + ";" (as ferramentas do backlog leem o JSON entre os dois).
   Passo que muda: suba o rev e escreva o "mudou". "ancoras" = trechos literais do código da tela do passo: o portão cobra o passo quando a PR mexe no bloco onde eles moram (ferramentas/treinamento/ do backlog). Prints com massa fictícia — nunca nome de cliente ou de pessoa (repositório público). */
window.AJUDA_BASE = {
 "formato": 1,
 "leia": "Base única dos passos (ProperCare-backlog#256 + #326). Treinamentos, o ▶ guia na tela e o assistente leem daqui. Passo que muda: suba o rev e escreva o mudou. Prints com massa fictícia (nunca nome de cliente ou de pessoa).",
 "trilhas": [
  {
   "id": "oficina-tecnico",
   "aba": "tec",
   "rot": "Técnico",
   "titulo": "Trilha do técnico",
   "sub": "Esteira da Oficina",
   "passos": [
    "ofc-tec-chegada",
    "ofc-tec-diagnostico",
    "ofc-tec-adiantar",
    "ofc-tec-kit",
    "ofc-tec-tarefa",
    "ofc-tec-teste",
    "ofc-tec-reprovado",
    "ofc-tec-montada"
   ]
  },
  {
   "id": "oficina-adm",
   "aba": "adm",
   "rot": "ADM",
   "titulo": "Trilha do ADM",
   "sub": "Esteira da Oficina",
   "passos": [
    "ofc-adm-abrir",
    "ofc-adm-aceite",
    "ofc-adm-pecas",
    "ofc-adm-trava",
    "ofc-adm-designar",
    "ofc-adm-saida",
    "ofc-adm-devolucao",
    "ofc-adm-documentos",
    "ofc-adm-servico-geral"
   ]
  }
 ],
 "passos": {
  "ofc-tec-chegada": {
   "titulo": "Registrar a chegada",
   "rev": 1,
   "conferido": "PCF V163",
   "caminho": [
    "PCF",
    "🏭 Oficina",
    "Minha vez",
    "Abrir a OS"
   ],
   "telas": [],
   "ancoras": [
    "Assumir e abrir o formulário"
   ],
   "faca": [
    "“Minha vez” mostra a OS designada para você.",
    "Na tarefa <b>Receber a máquina</b>: 🔒 <b>Assumir tarefa</b>.",
    "📋 <b>Abrir formulário</b> → Form 01: integridade, avarias e fotos.",
    "Depois: plaqueta e TAG."
   ],
   "obs": "Assumir trava a tarefa para você. Vai parar no meio? <b>Liberar tarefa</b>.",
   "prints": [
    {
     "src": "img/ofc-tec-chegada-1.jpg",
     "alt": "PCF: Minha vez com a OS"
    },
    {
     "src": "img/ofc-tec-chegada-2.jpg",
     "alt": "PCF: tarefa Receber a máquina assumida"
    }
   ]
  },
  "ofc-tec-diagnostico": {
   "titulo": "Fazer o diagnóstico",
   "rev": 1,
   "conferido": "PCF V163",
   "caminho": [
    "PCF",
    "a OS",
    "tarefas do Diagnóstico"
   ],
   "telas": [],
   "ancoras": [],
   "faca": [
    "Form 02 — diagnóstico sem desmontagem.",
    "Decisão <b>Precisa desmontar?</b> → Sim ou Não.",
    "Form 05 — termo de desmontagem: o cliente autoriza.",
    "Form 03 — peritagem mecânica + ficha de rotores.",
    "Form 04 — peritagem elétrica, quando precisa."
   ],
   "obs": "Sai da estação quando o laudo é anexado. O que você marcar como intervenção vira a lista de apoio do orçamento.",
   "prints": [
    {
     "src": "img/ofc-tec-diagnostico-1.jpg",
     "alt": "PCF: tarefas do recebimento e do diagnóstico"
    }
   ]
  },
  "ofc-tec-adiantar": {
   "titulo": "Adiantar a máquina",
   "rev": 1,
   "conferido": "PCF V163",
   "caminho": [
    "PCF",
    "🏭 Oficina",
    "a OS",
    "Pode começar?"
   ],
   "telas": [],
   "ancoras": [
    "Pode começar?"
   ],
   "faca": [
    "A fila sugere: 1º urgente · 2º OS com kit completo · 3º OS esperando peça.",
    "Na OS, o cartão <b>Pode começar?</b> mostra as peças e o que espera.",
    "Tarefa 🔒: o botão vira <b>Espera as peças</b>. Faça as outras: lavar, pintar, desmontar.",
    "A separação fechou o kit? A 🔒 some sozinha."
   ],
   "obs": "O escritório pode liberar uma tarefa 🔒 designando com motivo: o Assumir volta a ligar para você.",
   "prints": [
    {
     "src": "img/ofc-tec-adiantar-1.jpg",
     "alt": "PCF: cartão Pode começar?"
    },
    {
     "src": "img/ofc-tec-adiantar-2.jpg",
     "alt": "PCF: tarefas com Espera as peças"
    }
   ]
  },
  "ofc-tec-kit": {
   "titulo": "Pegar o kit e as peças",
   "rev": 1,
   "conferido": "PCF V163",
   "caminho": [
    "PCF",
    "Minha vez",
    "Continuar esta OS"
   ],
   "telas": [],
   "ancoras": [
    "Continuar esta OS",
    "Ler a etiqueta da separação"
   ],
   "faca": [
    "<b>Continuar esta OS</b>: a OS que você assumiu e não terminou vem primeiro.",
    "<b>Kit da OS</b>: veja onde está separado e toque em 🏷 <b>Ler a etiqueta da separação</b>. O kit pode vir em mais de uma caixa: leia a etiqueta de cada uma (“Caixa 1 de 3”).",
    "<b>Peças e serviços desta OS</b>: marque ✅ <b>Trocada</b> ou <b>Não trocada</b> em cada uma.",
    "Peça a mais: ＋ <b>Acrescentar peça ou serviço</b> → “já troquei” ou “precisa aprovar”."
   ],
   "obs": "“Precisa aprovar” vai para o escritório, que faz a proposta complementar na mesma OS.",
   "prints": [
    {
     "src": "img/ofc-tec-kit-1.jpg",
     "alt": "PCF: Continuar esta OS"
    },
    {
     "src": "img/ofc-tec-kit-2.jpg",
     "alt": "PCF: Kit da OS e peças"
    }
   ]
  },
  "ofc-tec-tarefa": {
   "titulo": "Fazer tarefa a tarefa",
   "rev": 1,
   "conferido": "PCF V163",
   "caminho": [
    "PCF",
    "a OS",
    "🔒 Assumir tarefa"
   ],
   "telas": [],
   "ancoras": [
    "Não consigo fazer",
    "Liberar tarefa"
   ],
   "faca": [
    "🔒 <b>Assumir tarefa</b> antes de começar (a trava dura 8 h).",
    "<b>Concluir tarefa</b> ao terminar: confirme início, fim e as fotos pedidas.",
    "<b>Liberar tarefa</b> se outra pessoa vai continuar.",
    "Travou? <b>Não consigo fazer</b> → Falta peça · Depende do cliente · Falta ferramenta / bancada · Outro motivo."
   ],
   "obs": "A OS sai da sua fila e o motivo fica registrado para o ADM. Avise o detalhe (qual peça, qual ferramenta).",
   "prints": [
    {
     "src": "img/ofc-tec-tarefa-1.jpg",
     "alt": "PCF: tarefa em execução"
    },
    {
     "src": "img/ofc-tec-tarefa-2.jpg",
     "alt": "PCF: O que está travando?"
    }
   ]
  },
  "ofc-tec-teste": {
   "titulo": "Testar e liberar",
   "rev": 1,
   "conferido": "PCF V163",
   "caminho": [
    "PCF",
    "a OS",
    "Teste e liberação"
   ],
   "telas": [],
   "ancoras": [],
   "faca": [
    "Formulário <b>Teste e Liberação · Parafuso</b>: 6 medições, 8 verificações e 4 fotos.",
    "<b>✅ Aprovado</b> → <b>Outra pessoa</b>: o líder ou técnico sênior assina. Não pode ser você.",
    "Sozinho na oficina? <b>Estou sozinho</b>: todas as medições e fotos ficam obrigatórias.",
    "<b>Enviar o teste</b> → a tarefa conclui e a máquina vai para 9 · Pronta p/ entrega."
   ],
   "obs": "Pistão: o formulário de execução já tem o mesmo cartão “Resultado e liberação”.",
   "prints": [
    {
     "src": "img/ofc-tec-teste-1.jpg",
     "alt": "Formulário de teste: Aprovado"
    }
   ]
  },
  "ofc-tec-reprovado": {
   "titulo": "Teste reprovado",
   "rev": 1,
   "conferido": "PCF V163",
   "caminho": [
    "PCF",
    "a OS",
    "🧪 Novo teste"
   ],
   "telas": [],
   "ancoras": [],
   "faca": [
    "<b>↩ Reprovado</b> → escreva o motivo (obrigatório).",
    "A tarefa de teste <b>não</b> conclui: a máquina volta para 7 e conta como <b>retrabalho</b>.",
    "Consertou? <b>🧪 Novo teste</b>: o formulário abre preenchido.",
    "Item reprovado em uma lista impede o Aprovado."
   ],
   "obs": "O retrabalho aparece nos Números da oficina, na reunião técnica.",
   "prints": [
    {
     "src": "img/ofc-tec-reprovado-1.jpg",
     "alt": "Formulário de teste: Reprovado com o motivo"
    },
    {
     "src": "img/ofc-tec-reprovado-2.jpg",
     "alt": "Teste REPROVADO registrado"
    }
   ]
  },
  "ofc-tec-montada": {
   "titulo": "Máquina devolvida: montar",
   "rev": 2,
   "conferido": "PCM V520",
   "caminho": [
    "PCM",
    "Ordens de serviço",
    "Oficina",
    "cartão da ↩",
    "🔧 Marcar como montada"
   ],
   "telas": [
    "osOficina"
   ],
   "ancoras": [
    "Marcar como montada"
   ],
   "faca": [
    "O cliente recusou a proposta: a máquina vai para <b>↩ Devolução</b>.",
    "Monte a máquina para devolver.",
    "No painel 🚚 Saída do cartão, em \"Para registrar a saída, falta\": 🔧 <b>Marcar como montada</b>."
   ],
   "obs": "A máquina espera na área de espera, que também é a das devoluções.",
   "prints": [
    {
     "src": "img/ofc-tec-montada-1.jpg",
     "alt": "PCM: painel Saída de uma devolução"
    }
   ],
   "mudou": "O botão 🔧 Marcar como montada agora fica no topo do painel, na lista do que falta para a saída."
  },
  "ofc-adm-abrir": {
   "titulo": "Abrir a OS",
   "rev": 1,
   "conferido": "PCM V389",
   "caminho": [
    "PCM",
    "Ordens de serviço",
    "Lista",
    "＋ Nova OS"
   ],
   "telas": [
    "os"
   ],
   "ancoras": [
    "O que o cliente relatou",
    "Abrir ordem de serviço"
   ],
   "faca": [
    "<b>Cliente</b>: busque pelo nome, cidade ou CNPJ e escolha na lista.",
    "<b>Tipo de OS</b> de oficina (ex.: reforma): o tipo traz o roteiro padrão.",
    "<b>Local</b>: Oficina.",
    "<b>O que o cliente relatou</b>: a queixa, com as palavras do cliente.",
    "<b>Abrir OS</b> → a OS nasce e aparece no Quadro em 1 · Recebida."
   ],
   "obs": "Uma OS por máquina. No painel que abre: 🃏 Cartão de bancada.",
   "prints": [
    {
     "src": "img/ofc-adm-abrir-1.jpg",
     "alt": "PCM: Abrir ordem de serviço"
    }
   ]
  },
  "ofc-adm-aceite": {
   "titulo": "Aceite e empilhar a execução",
   "rev": 1,
   "conferido": "PCM V389",
   "caminho": [
    "PCM",
    "Comercial",
    "a oportunidade",
    "🛠 OS e faturamento"
   ],
   "telas": [
    "comercial",
    "osOficina"
   ],
   "ancoras": [
    "Responder «Sim» e empilhar"
   ],
   "faca": [
    "Registrar o aceite na oportunidade responde sozinho, na OS, a tarefa <b>Cliente aprovou o orçamento?</b>.",
    "O balão <b>Aceite registrado</b> oferece ➕ <b>Empilhar a execução</b>.",
    "O empilhar já vem marcado com os serviços da proposta: confira e <b>Empilhar</b>.",
    "Pela OS: <b>Cliente aprovou o orçamento?</b> → <b>Responder «Sim» e empilhar a execução</b> faz os dois de uma vez."
   ],
   "obs": "O aceite que vale é sempre o da oportunidade. A tarefa da OS só acompanha.",
   "prints": [
    {
     "src": "img/ofc-adm-aceite-1.jpg",
     "alt": "PCM: aceite registrado com Empilhar a execução"
    },
    {
     "src": "img/ofc-adm-aceite-2.jpg",
     "alt": "PCM: Empilhar a execução pré-marcado"
    }
   ]
  },
  "ofc-adm-pecas": {
   "titulo": "As peças já chegaram?",
   "rev": 2,
   "conferido": "PCM V540",
   "caminho": [
    "PCM",
    "Compras",
    "📋 Pedidos em andamento"
   ],
   "telas": [
    "pedidosAndamento"
   ],
   "ancoras": [
    "Parados há 5 dias"
   ],
   "faca": [
    "Uma linha por oportunidade: 📦 peças · 🛒 compra · 🧺 separação · 🛠 execução · 💵 faturamento.",
    "“Com quem · há” diz o próximo passo, quem tem de agir e há quantos dias. É a mesma frase da oportunidade e da OS.",
    "Filtros úteis: <b>Parados há 5 dias ou mais</b> e <b>Só os meus</b>."
   ],
   "obs": "No Quadro, a máquina que espera peça fica em 5 · Preparação.",
   "prints": [
    {
     "src": "img/ofc-adm-pecas-1.jpg",
     "alt": "PCM: Pedidos em andamento"
    }
   ],
   "mudou": "A frase do próximo passo é a mesma em todas as telas; o filtro “Adm / PCP” agora se chama “Líder”."
  },
  "ofc-adm-trava": {
   "titulo": "Trava por tarefa no roteiro",
   "rev": 1,
   "conferido": "PCM V389",
   "caminho": [
    "PCM",
    "Administração",
    "Roteiros por tipo de OS"
   ],
   "telas": [
    "templates"
   ],
   "ancoras": [
    "🔧 terceiro"
   ],
   "faca": [
    "Marque <b>📦 kit</b> na tarefa que usa as peças e <b>🔧 terceiro</b> na que espera serviço de fora.",
    "O toque grava na hora e já vale para as OS abertas. Sem marca no roteiro, nada trava.",
    "Designar uma tarefa 🔒 pede o <b>motivo</b>. Cancelar = não designa."
   ],
   "obs": "Só o administrador marca o roteiro. O motivo fica registrado na OS.",
   "prints": [
    {
     "src": "img/ofc-adm-trava-1.jpg",
     "alt": "PCM: roteiro com as marcas kit e terceiro"
    }
   ]
  },
  "ofc-adm-designar": {
   "titulo": "Designar o técnico",
   "rev": 3,
   "conferido": "PCM VNOVO192",
   "caminho": [
    "PCM",
    "Ordens de serviço",
    "Oficina",
    "painel da OS",
    "tarefa",
    "Designar"
   ],
   "telas": [
    "osOficina"
   ],
   "ancoras": [
    "<ul class=\"qof-falta\">"
   ],
   "faca": [
    "O cartão mostra o próximo passo, com quem está e há quantos dias: → <b>Designar o técnico · Líder · há 2 dias</b>.",
    "A designação é feita na reunião rápida da manhã — mecânico × elétrico.",
    "Designe no painel da OS ou pela Caixa de entrada.",
    "Cartão com <b>⛔ Parada</b>: a máquina espera alguma coisa. A frase diz o motivo e até quando.",
    "<b>A designação manda; a fila só sugere.</b>"
   ],
   "obs": "Dois técnicos podem estar na mesma OS. Urgente fura a fila.",
   "prints": [
    {
     "src": "img/ofc-adm-designar-1.jpg",
     "alt": "PCM: Quadro da Oficina"
    }
   ],
   "mudou": "A OS parada mostra no cartão o motivo, a previsão e com quem está, no lugar do próximo passo."
  },
  "ofc-adm-saida": {
   "titulo": "Pronta: avisar, faturar e registrar a saída",
   "rev": 2,
   "conferido": "PCM V520",
   "caminho": [
    "PCM",
    "Ordens de serviço",
    "Oficina",
    "cartão da 9",
    "🚚 Saída"
   ],
   "telas": [
    "osOficina"
   ],
   "ancoras": [
    "Registrar o aviso"
   ],
   "faca": [
    "📣 <b>Avisar o cliente</b>: canal, contato e texto pronto → <b>Registrar o aviso</b>.",
    "💵 <b>Faturar</b>: mostra a ficha e abre a de sempre. O faturamento não muda.",
    "🚚 <b>Registrar a saída</b>: como saiu e quem levou → confirmar.",
    "A máquina sai do Quadro. Falta algo? O topo do painel lista o que falta, cada item com o seu botão. OS ainda aberta: <b>Abrir a OS para concluir</b> (ou 🛠 Abrir a OS, no rodapé) — ao fechar a OS, a Saída volta aberta."
   ],
   "obs": "O Financeiro pode segurar a saída de um cliente até a nota: Financeiro › 💵 A faturar › 🔓 ao lado do cliente.",
   "prints": [
    {
     "src": "img/ofc-adm-saida-1.jpg",
     "alt": "PCM: painel Saída"
    }
   ],
   "mudou": "O topo do painel diz o que falta para a saída (cada item com o seu botão) e, ao fechar a OS aberta pelo painel, a Saída volta."
  },
  "ofc-adm-devolucao": {
   "titulo": "Devolução: o cliente recusou",
   "rev": 2,
   "conferido": "PCM V520",
   "caminho": [
    "PCM",
    "Ordens de serviço",
    "Oficina",
    "cartão da ↩",
    "🚚 Saída"
   ],
   "telas": [
    "osOficina"
   ],
   "ancoras": [
    "Cobrar o diagnóstico",
    "Marcar como montada"
   ],
   "faca": [
    "Entra quando a oportunidade é perdida ou “Cliente aprovou o orçamento?” = Não.",
    "O técnico marca 🔧 <b>montada</b> quando a máquina está pronta para devolver.",
    "<b>Cobrar o diagnóstico?</b> Sim + valor, ou Não cobrar: a cobrança vai para o Financeiro.",
    "O topo do painel lista o que ainda falta (montada, cobrança) com o botão de cada um; depois, como na 9: avisar o cliente e registrar a saída."
   ],
   "obs": "A máquina espera na área de espera, que também é a das devoluções.",
   "prints": [
    {
     "src": "img/ofc-tec-montada-1.jpg",
     "alt": "PCM: painel Saída de uma devolução"
    }
   ],
   "mudou": "O topo do painel lista o que falta para a saída (montada e cobrança do diagnóstico), cada item com o seu botão."
  },
  "ofc-adm-documentos": {
   "titulo": "Documentos do atendimento",
   "rev": 1,
   "conferido": "PCM V556",
   "caminho": [
    "PCM",
    "Documentos",
    "🛠 Atendimentos"
   ],
   "telas": [
    "docs"
   ],
   "ancoras": [
    "Falta assinatura do cliente"
   ],
   "faca": [
    "Cada linha é uma máquina de uma OS, com o selo do laudo e o nº de fotos.",
    "<b>✍ Falta assinatura do cliente</b>: ficam só os laudos sem a assinatura do cliente.",
    "Clique na linha: o painel mostra o laudo, os selos e as fotos por item do formulário.",
    "Visita feita sem OS: aba <b>🗂 Sem OS</b> → <b>🔗 Ligar à OS</b>."
   ],
   "obs": "As abas 📝 Comercial, ✍ Assinaturas e 🔒 Internos separam os documentos por natureza.",
   "prints": [
    {
     "src": "img/ofc-adm-documentos-1.jpg",
     "alt": "PCM: Documentos por atendimento"
    }
   ]
  },
  "ofc-adm-servico-geral": {
   "titulo": "Serviço sem máquina",
   "rev": 1,
   "conferido": "PCM V389",
   "caminho": [
    "PCM",
    "Comercial",
    "＋ Oportunidade",
    "🧰 Serviço geral — sem máquina"
   ],
   "telas": [
    "comercial"
   ],
   "ancoras": [
    "Serviço geral — sem máquina"
   ],
   "faca": [
    "Na ＋ Oportunidade com <b>Serviço</b>, marque <b>🧰 Serviço geral — sem máquina</b> (o 🔎 se desmarca sozinho).",
    "A proposta e o aceite são os de sempre; nada pede máquina nem OS.",
    "Na aba <b>🛠 OS e faturamento</b>: o dia, quem fez e <b>✅ Marcar serviço executado</b> → a oportunidade vai para Faturamento.",
    "A ficha de faturamento sai sem OS."
   ],
   "obs": "No quadro, o card tem o selo 🧰 serviço geral.",
   "prints": [
    {
     "src": "img/ofc-adm-servico-geral-1.jpg",
     "alt": "PCM: ＋ Oportunidade com Serviço geral"
    }
   ]
  }
 }
};
