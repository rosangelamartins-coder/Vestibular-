/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { UniversityCourse, InstitutionType, QuizQuestion } from "./types";

export const UNIVERSITY_COURSES: UniversityCourse[] = [
  {
    id: "usp-medicina",
    name: "Medicina",
    university: "USP",
    universityFullName: "USP - Univ. de São Paulo",
    type: InstitutionType.ESTADUAL,
    city: "São Paulo",
    state: "SP",
    cutoffScore: 815.4,
    durationSemesters: 12,
    totalSpots: 175,
    ranking: "#1 América Latina",
    campusName: "Campus Butantã",
    description: "O curso de Medicina da USP é referência mundial, oferecendo formação integral focada em pesquisa, ética clínica e impacto social no maior complexo hospitalar da América Latina.",
    requirements: [
      "Ensino Médio Completo (Certificação oficial ou declaração de conclusão).",
      "Vestibular Fuvest (Aprovação nas duas fases do exame oficial da USP).",
      "Provas Específicas (Excelente desempenho em Biologia, Física e Química na 2ª fase)."
    ],
    enrollmentFee: "R$ 211,00",
    feeExemptionDetails: "Possibilidade de Isenção disponível para candidatos de baixa renda e alunos de escola pública através do portal Fuvest.",
    dates: {
      inscriptionsStart: "14 Ago",
      inscriptionsEnd: "23 Set",
      firstPhaseDate: "17 de Novembro",
      firstPhaseDateIso: "2026-11-17",
      secondPhaseDate: "15 — 16 Dez",
      finalResultDate: "22 Janeiro 2027"
    },
    jobSalary: "R$ 10.000 — R$ 15.000 para recém-formados em plantões.",
    jobEmployability: "98% dos egressos estão inseridos no mercado em 6 meses.",
    jobResearch: "Acesso a intercâmbios e laboratórios de ponta no HC-USP."
  },
  {
    id: "unicamp-computacao",
    name: "Eng. de Computação",
    university: "UNICAMP",
    universityFullName: "UNICAMP - Universidade Estadual de Campinas",
    type: InstitutionType.ESTADUAL,
    city: "Campinas",
    state: "SP",
    cutoffScore: 792.0,
    durationSemesters: 10,
    totalSpots: 90,
    ranking: "#2 Nacional",
    campusName: "Campus Barão Geraldo",
    description: "Curso de vanguarda tecnológica focado no desenvolvimento de hardware, software embarcado e sistemas inteligentes de processamento paralelo, integrado com o dinâmico pólo industrial de Campinas.",
    requirements: [
      "Ensino Médio Completo.",
      "Vestibular Unicamp (Excelente pontuação nas provas de Matemática e Física).",
      "Proficiência Técnica básica demonstrada nas etapas discursivas."
    ],
    enrollmentFee: "R$ 210,00",
    feeExemptionDetails: "Isenção para estudantes de famílias cadastradas no CadÚnico e bolsistas de rede privada ou pública.",
    dates: {
      inscriptionsStart: "31 Jul",
      inscriptionsEnd: "31 Ago",
      firstPhaseDate: "20 de Outubro",
      firstPhaseDateIso: "2026-10-20",
      secondPhaseDate: "01 — 02 Dez",
      finalResultDate: "18 Janeiro 2027"
    },
    jobSalary: "R$ 8.000 — R$ 12.0000 para juniores em Big Techs brasileiras.",
    jobEmployability: "95% de empregabilidade antes do término do trabalho de conclusão.",
    jobResearch: "Parcerias de ponta com CNPEM (Sirius) e institutos de computação locais."
  },
  {
    id: "ufrj-direito",
    name: "Direito",
    university: "UFRJ",
    universityFullName: "UFRJ - Universidade Federal do Rio de Janeiro",
    type: InstitutionType.FEDERAL,
    city: "Rio de Janeiro",
    state: "RJ",
    cutoffScore: 778.5,
    durationSemesters: 10,
    totalSpots: 120,
    ranking: "#3 em Ciências Humanas",
    campusName: "FND - Centro",
    isAiFeatured: true,
    aiSuggestion: "IA Sugestão: Alta compatibilidade com seu perfil de humanidades.",
    description: "A Faculdade Nacional de Direito da UFRJ prepara profissionais com forte base humanística e jurídica, voltados à defensoria pública, magistratura, advocacia privada, e direitos humanos.",
    requirements: [
      "Ensino Médio Completo.",
      "Aprovação no ENEM / Sisu com peso significativo em Redação e Ciências Humanas.",
      "Inscrição homologada no sistema unificado federal."
    ],
    enrollmentFee: "Gratuito (Por Lei Federal)",
    feeExemptionDetails: "Taxa de inscrição ISENTA por se tratar de sistema público via ENEM/Sisu, pagando apenas a taxa de inscrição do ENEM (com isenção conforme perfil socioeconômico).",
    dates: {
      inscriptionsStart: "22 Jan",
      inscriptionsEnd: "25 Jan",
      firstPhaseDate: "03 e 10 Nov (ENEM)",
      firstPhaseDateIso: "2026-11-03",
      secondPhaseDate: "Sisu Unificado (Janeiro)",
      finalResultDate: "30 Janeiro 2027"
    },
    jobSalary: "R$ 6.000 — R$ 11.000 em escritórios corporativos ou concursos públicos iniciais.",
    jobEmployability: "90% atuando no setor jurídico ou em preparações ativas de elite.",
    jobResearch: "UFRJ abriga os maiores repositórios históricos de jurisprudência nacional."
  },
  {
    id: "unesp-veterinaria",
    name: "Medicina Veterinária",
    university: "UNESP",
    universityFullName: "UNESP - Univ. Estadual Paulista",
    type: InstitutionType.ESTADUAL,
    city: "Botucatu",
    state: "SP",
    cutoffScore: 785.4,
    durationSemesters: 10,
    totalSpots: 80,
    ranking: "#1 Medicina Veterinária SP",
    campusName: "Campus Botucatu",
    description: "Curso de destaque focado em clínica médica de grandes e pequenos animais, epidemiologia, patologia animal e controle de zoonoses com completa infraestrutura de hospitais veterinários.",
    requirements: [
      "Ensino Médio Completo.",
      "Vestibular Vunesp (Duas fases de excelência em Ciências Biológicas e Exatas).",
      "Capacidade para atuação clínica e aulas de campo integradas."
    ],
    enrollmentFee: "R$ 192,00",
    feeExemptionDetails: "Isenção parcial para quem comprovar baixa renda e desconto de 50% para estudantes matriculados em ensino público paulista.",
    dates: {
      inscriptionsStart: "04 Set",
      inscriptionsEnd: "09 Out",
      firstPhaseDate: "15 de Novembro",
      firstPhaseDateIso: "2026-11-15",
      secondPhaseDate: "08 — 09 Dez",
      finalResultDate: "31 Janeiro 2027"
    },
    jobSalary: "R$ 5.500 — R$ 9.000 em clínicas privadas ou no agronegócio de Botucatu.",
    jobEmployability: "91% de absorção em multinacionais de saúde animal ou consultoria rural.",
    jobResearch: "Laboratórios integrados de patologia e pesquisa de vacinas com impacto global."
  },
  {
    id: "ufmg-psicologia",
    name: "Psicologia",
    university: "UFMG",
    universityFullName: "UFMG - Universidade Federal de Minas Gerais",
    type: InstitutionType.FEDERAL,
    city: "Belo Horizonte",
    state: "MG",
    cutoffScore: 765.2,
    durationSemesters: 10,
    totalSpots: 90,
    ranking: "#2 federal em Psicologia",
    campusName: "Campus Pampulha",
    description: "Referência no estudo do comportamento humano e saúde mental. Possui excelente integração entre vertentes cognitivo-comportamentais, psicanalíticas e clínica social comunitária.",
    requirements: [
      "Ensino Médio Completo.",
      "Nota do ENEM com ampla concorrência ou cotas sociais via Sisu.",
      "Conclusão de documentos de pré-matrícula federal."
    ],
    enrollmentFee: "Gratuito (Por Lei Federal)",
    feeExemptionDetails: "Isenção total no processo seletivo do Sisu com custos limitados ao exame ENEM nacional.",
    dates: {
      inscriptionsStart: "22 Jan",
      inscriptionsEnd: "25 Jan",
      firstPhaseDate: "03 e 10 Nov (ENEM)",
      firstPhaseDateIso: "2026-11-03",
      secondPhaseDate: "Sisu Unificado (Janeiro)",
      finalResultDate: "30 Janeiro 2027"
    },
    jobSalary: "R$ 4.000 — R$ 8.000 em clínicas privadas de psicologia ou RH corporativo.",
    jobEmployability: "89% de egressos atuando de forma autonoma ou integrada em planos de saúde.",
    jobResearch: "Centro de pesquisa líder em neuropsicologia computacional e desenvolvimento cognitivo."
  },
  {
    id: "pucsp-jornalismo",
    name: "Jornalismo",
    university: "PUC-SP",
    universityFullName: "PUC-SP - Pontifícia Universidade Católica",
    type: InstitutionType.PARTICULAR,
    city: "São Paulo",
    state: "SP",
    cutoffScore: 650.0,
    durationSemesters: 8,
    totalSpots: 60,
    ranking: "#1 Jornalismo Privado SP",
    campusName: "Campus Monte Alegre",
    description: "Tradicional curso focado em ética, investigação, novas mídias sociais digitais e mídias tradicionais (rádio, TV e assessoria de imprensa) no coração cultural de São Paulo.",
    requirements: [
      "Ensino Médio Completo.",
      "Processo de Vestibular PUC ou nota do ENEM para bolsas parciais.",
      "Histórico escolar com média geral compatível."
    ],
    enrollmentFee: "R$ 150,00",
    feeExemptionDetails: "Bolsas Prouni 50% e 100% disponíveis conforme perfil socioeconômico e excelente classificação no ENEM.",
    dates: {
      inscriptionsStart: "01 Out",
      inscriptionsEnd: "15 Nov",
      firstPhaseDate: "01 de Dezembro",
      firstPhaseDateIso: "2026-12-01",
      secondPhaseDate: "Redação e Prova Geral",
      finalResultDate: "15 Dezembro 2024"
    },
    jobSalary: "R$ 3.500 — R$ 6.500 em redações jornalísticas, portais e agências digitais.",
    jobEmployability: "87% de colocação direta em canais de mídia e departamentos de assessoria.",
    jobResearch: "Atividades ligadas ao Laboratório de Comunicação e Laboratórios Integrados de Mídias."
  }
];

export const STATES_LIST = ["Todas as Regiões", "SP", "RJ", "MG", "PR", "RS"];
export const CITIES_LIST = [
  "São Paulo",
  "Campinas",
  "Botucatu",
  "Rio de Janeiro",
  "Belo Horizonte",
  "Curitiba"
];

export const MOCK_QUIZ_QUESTIONS: Record<string, QuizQuestion[]> = {
  "biologicas": [
    {
      id: "q1",
      question: "No processo de respiração celular anaeróbia ou fermentação lática, qual é o saldo líquido de moléculas de ATP geradas por molécula de glicose?",
      options: ["1 ATP", "2 ATPs", "36 ATPs", "38 ATPs"],
      correctOptionIndex: 1,
      explanation: "A glicólise, que ocorre antes da fermentação lática, consome 2 ATPs e gera 4 ATPs, tendo como saldo líquido exatamente 2 ATPs por molécula de glicose degrada anaerobiamente."
    },
    {
      id: "q2",
      question: "Qual organela citoplasmática é responsável pela desintoxicação celular de álcool e outras substâncias químicas nocivas nas células hepáticas?",
      options: ["Complexo de Golgi", "Lisossomos", "Retículo Endoplasmático Liso", "Nucléolo"],
      correctOptionIndex: 2,
      explanation: "O Retículo Endoplasmático Liso (ou Não-Granuloso) atua intensamente no metabolismo de lipídios e na degradação (desintoxicação) extracelular e intracelular de etanol e toxinas."
    }
  ],
  "exatas": [
    {
      id: "q3",
      question: "Numa progressão geométrica (PG) de termos positivos com primeiro termo a1 = 3 e razão q = 2, qual é o valor numérico do sexto termo (a6)?",
      options: ["48", "96", "192", "384"],
      correctOptionIndex: 1,
      explanation: "O termo n de uma PG é dado por an = a1 * q^(n-1). Portanto: a6 = 3 * 2^(6-1) = 3 * 2^5 = 3 * 32 = 96."
    },
    {
      id: "q4",
      question: "Uma partícula move-se em linha reta de acordo com a função horária S(t) = 5t² - 2t + 8 (S em metros, t em segundos). Qual é a sua aceleração em m/s² no instante t = 3s?",
      options: ["10 m/s²", "28 m/s²", "3 m/s²", "30 m/s²"],
      correctOptionIndex: 0,
      explanation: "A aceleração é a segunda derivada em relação ao tempo. S'(t) = v(t) = 10t - 2. S''(t) = a(t) = 10. A aceleração é constante e vale 10 m/s²."
    }
  ],
  "humanas": [
    {
      id: "q5",
      question: "O conceito de 'Modernidade Líquida', caracterizado pela volatilidade dos laços sociais e relações descartáveis na globalização moderna, foi cunhado por qual pensador?",
      options: ["Karl Marx", "Émile Durkheim", "Zygmunt Bauman", "Max Weber"],
      correctOptionIndex: 2,
      explanation: "Zygmunt Bauman, proeminente sociólogo polonês, desenvolveu a teoria da Modernidade Líquida para definir as relações imperfeitas e instáveis da nossa era capitalista instantânea."
    },
    {
      id: "q6",
      question: "No contexto da História do Brasil, o Tratado de Petrópolis (1903), negociado pelo Barão do Rio Branco, garantiu a incorporação de qual território atual para o Brasil?",
      options: ["Uruguai", "Acre", "Roraima", "Amapá"],
      correctOptionIndex: 1,
      explanation: "O Tratado de Petrópolis selou a compra do território do Acre da Bolívia, pacificando a disputa da extração da borracha na região liderada por seringueiros brasileiros."
    }
  ]
};
