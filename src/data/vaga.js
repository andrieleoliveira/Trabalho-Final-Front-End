const formatarSalario = valor =>
    valor.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });

function criarVaga(
    id, empresa, cargo, salarioMin, salarioMax,
    modelo, area, tipo, localizacao, cidade, tempo,
    descricao
) {
    return {
        id,
        empresa,
        cargo,
        salarioMin,
        salarioMax,
        salario: `${formatarSalario(salarioMin)} - ${formatarSalario(salarioMax)}`,
        modelo,
        area,
        tipo,
        localizacao,
        cidade,
        tempo,
        descricao
    };
}

const vagalist = [

    criarVaga(
        1, "Tec Solutions", "Desenvolvedor Front-end",
        5000, 7000, "Remoto", "Tecnologia", "Efetivo",
        "Santa Catarina", "Criciúma", "2h",
        "Desenvolvimento de interfaces modernas e responsivas utilizando React, JavaScript, HTML e CSS. Participação em projetos de inovação e melhoria da experiência do usuário."
    ),

    criarVaga(
        2, "Stark Industries", "Desenvolvedor Back-end",
        7000, 10000, "Híbrido", "Tecnologia", "Efetivo",
        "São Paulo", "São Paulo", "20h",
        "Desenvolvimento e manutenção de APIs, integração com bancos de dados e implementação de soluções escaláveis para sistemas corporativos."
    ),

    criarVaga(
        3, "Sky Net", "Engenheiro de Inteligência Artificial",
        12000, 18000, "Híbrido", "Tecnologia", "Efetivo",
        "São Paulo", "Campinas", "24h",
        "Desenvolvimento de soluções de inteligência artificial, modelos preditivos e automação de processos empresariais."
    ),

    criarVaga(
        4, "Studio Flow", "Designer UX/UI",
        4000, 6500, "Remoto", "Design", "Efetivo",
        "Paraná", "Curitiba", "3h",
        "Criação de interfaces digitais, protótipos interativos e pesquisas com usuários para melhorar a experiência de navegação em produtos digitais."
    ),

    criarVaga(
        5, "Build Engenharia", "Engenheiro Civil",
        6000, 9000, "Presencial", "Engenharia", "Efetivo",
        "Santa Catarina", "Florianópolis", "5h",
        "Planejamento, acompanhamento e execução de projetos de construção civil, garantindo qualidade, segurança e cumprimento dos prazos."
    ),

    criarVaga(
        6, "Connect People", "Analista de Recursos Humanos",
        3000, 4500, "Híbrido", "Recursos Humanos", "Efetivo",
        "Rio Grande do Sul", "Porto Alegre", "6h",
        "Atuação em recrutamento e seleção, integração de novos colaboradores e desenvolvimento de iniciativas de clima organizacional."
    ),

    criarVaga(
        7, "Creative Lab", "Estagiário de Design",
        1200, 1800, "Híbrido", "Design", "Estágio",
        "Santa Catarina", "Criciúma", "8h",
        "Apoio na criação de peças gráficas, apresentações, materiais institucionais e conteúdos visuais para redes sociais."
    ),

    criarVaga(
        8, "Digital Growth", "Analista de Marketing Digital",
        3500, 5500, "Remoto", "Marketing", "Efetivo",
        "São Paulo", "São Paulo", "10h",
        "Planejamento e execução de campanhas digitais, acompanhamento de indicadores de desempenho e otimização de estratégias de comunicação."
    ),

    criarVaga(
        9, "Prime Finance", "Analista Financeiro",
        4000, 6000, "Presencial", "Financeiro", "Efetivo",
        "Paraná", "Curitiba", "12h",
        "Controle de contas a pagar e receber, elaboração de relatórios financeiros e acompanhamento do fluxo de caixa da empresa."
    ),

    criarVaga(
        10, "Cloud Systems", "Engenheiro DevOps",
        9000, 14000, "Remoto", "Tecnologia", "Efetivo",
        "Minas Gerais", "Belo Horizonte", "14h",
        "Automação de processos de implantação, gerenciamento de infraestrutura em nuvem e monitoramento de aplicações."
    ),

    criarVaga(
        11, "Vision Management", "Gerente de Projetos",
        8000, 12000, "Híbrido", "Gestão", "Efetivo",
        "São Paulo", "São Paulo", "15h",
        "Coordenação de equipes multidisciplinares, gerenciamento de cronogramas e acompanhamento de entregas e indicadores de projetos."
    ),

    criarVaga(
        12, "Health Plus", "Assistente Administrativo",
        2000, 3000, "Presencial", "Administração", "Efetivo",
        "Santa Catarina", "Joinville", "18h",
        "Organização de documentos, atendimento interno, controle de informações administrativas e suporte às rotinas operacionais."
    ),

    criarVaga(
        13, "Data Insight", "Analista de Dados",
        5000, 8000, "Remoto", "Tecnologia", "Efetivo",
        "Rio Grande do Sul", "Porto Alegre", "19h",
        "Tratamento e análise de grandes volumes de dados, criação de dashboards e geração de informações estratégicas para decisões empresariais."
    ),

    criarVaga(
        14, "EngTech", "Estagiário de Engenharia",
        1500, 2200, "Presencial", "Engenharia", "Estágio",
        "Santa Catarina", "Blumenau", "21h",
        "Auxílio no desenvolvimento de projetos técnicos, elaboração de relatórios e acompanhamento de atividades de engenharia."
    ),

    criarVaga(
        15, "Social Up", "Social Media",
        1800, 2800, "Remoto", "Marketing", "Meio período",
        "Paraná", "Curitiba", "1d",
        "Produção de conteúdo para redes sociais, organização do calendário editorial e acompanhamento de métricas de engajamento."
    ),

    criarVaga(
        16, "Next Code", "Estagiário de Desenvolvimento",
        1400, 2000, "Remoto", "Tecnologia", "Estágio",
        "Santa Catarina", "Criciúma", "1d",
        "Apoio ao desenvolvimento de aplicações web, correção de pequenos problemas e aprendizado de boas práticas de programação."
    ),

    criarVaga(
        17, "Pixel House", "Designer Gráfico",
        3000, 4800, "Presencial", "Design", "Efetivo",
        "São Paulo", "Santos", "1d",
        "Desenvolvimento de identidades visuais, materiais promocionais, peças publicitárias e apresentações comerciais."
    ),

    criarVaga(
        18, "Smart Business", "Consultor Comercial",
        3000, 7000, "Híbrido", "Comercial", "Efetivo",
        "Rio Grande do Sul", "Caxias do Sul", "1d",
        "Prospecção de novos clientes, apresentação de soluções, negociação comercial e acompanhamento de oportunidades de venda."
    ),

    criarVaga(
        19, "Safe Systems", "Analista de Segurança da Informação",
        7000, 11000, "Remoto", "Tecnologia", "Efetivo",
        "São Paulo", "São Paulo", "2d",
        "Monitoramento de sistemas, análise de riscos e implementação de políticas de segurança para proteção de informações corporativas."
    ),

    criarVaga(
        20, "Industrial Works", "Engenheiro Mecânico",
        6500, 9500, "Presencial", "Engenharia", "Efetivo",
        "Santa Catarina", "Joinville", "2d",
        "Desenvolvimento de projetos mecânicos, acompanhamento de processos industriais e otimização de equipamentos e sistemas produtivos."
    ),

    criarVaga(
        21, "Market Pro", "Estagiário de Marketing",
        1200, 1800, "Híbrido", "Marketing", "Estágio",
        "Minas Gerais", "Belo Horizonte", "2d",
        "Auxílio na criação de campanhas, produção de conteúdo, pesquisas de mercado e acompanhamento de resultados de marketing."
    ),

    criarVaga(
        22, "People First", "Assistente de Recursos Humanos",
        1800, 2800, "Presencial", "Recursos Humanos", "Meio período",
        "Paraná", "Londrina", "2d",
        "Suporte aos processos seletivos, organização de documentos admissionais e atendimento aos colaboradores."
    ),

    criarVaga(
        23, "Blue Ocean", "Product Manager",
        10000, 15000, "Remoto", "Gestão", "Efetivo",
        "São Paulo", "São Paulo", "3d",
        "Definição da estratégia de produtos digitais, priorização de funcionalidades e alinhamento entre equipes de negócio, design e tecnologia."
    ),

    criarVaga(
        24, "Solutions Hub", "Analista de Suporte Técnico",
        2800, 4500, "Híbrido", "Tecnologia", "Efetivo",
        "Santa Catarina", "Criciúma", "3d",
        "Atendimento aos usuários, investigação de problemas técnicos, registro de chamados e suporte à utilização de sistemas."
    ),

    criarVaga(
        25, "Finance Now", "Estagiário Financeiro",
        1300, 1900, "Presencial", "Financeiro", "Estágio",
        "Rio Grande do Sul", "Porto Alegre", "3d",
        "Auxílio na conciliação bancária, lançamento de despesas e organização de documentos e relatórios financeiros."
    ),

    criarVaga(
        26, "Urban Design", "Diretor de Arte",
        6500, 10000, "Híbrido", "Design", "Efetivo",
        "São Paulo", "São Paulo", "3d",
        "Direção criativa de campanhas publicitárias, desenvolvimento de conceitos visuais e orientação de equipes de criação."
    ),

    criarVaga(
        27, "Green Energy", "Engenheiro Ambiental",
        5500, 8500, "Presencial", "Engenharia", "Efetivo",
        "Paraná", "Curitiba", "4d",
        "Elaboração de estudos ambientais, acompanhamento de indicadores de sustentabilidade e desenvolvimento de projetos de redução de impactos."
    ),

    criarVaga(
        28, "Mobile First", "Desenvolvedor Mobile",
        6500, 10500, "Remoto", "Tecnologia", "Efetivo",
        "Minas Gerais", "Uberlândia", "4d",
        "Desenvolvimento de aplicativos móveis, integração com serviços externos e implementação de melhorias de desempenho e usabilidade."
    ),

    criarVaga(
        29, "Business Core", "Estagiário Administrativo",
        1000, 1600, "Presencial", "Administração", "Estágio",
        "Santa Catarina", "Tubarão", "4d",
        "Acompanhamento de rotinas administrativas, atualização de planilhas e suporte à organização de processos internos."
    ),

    criarVaga(
        30, "Sales Force BR", "Executivo de Vendas",
        4500, 8500, "Híbrido", "Comercial", "Efetivo",
        "São Paulo", "Campinas", "4d",
        "Condução de negociações comerciais, gerenciamento da carteira de clientes e acompanhamento de metas e resultados de vendas."
    ),

    criarVaga(
        31, "Quality Software", "Analista de Testes QA",
        4000, 7000, "Remoto", "Tecnologia", "Efetivo",
        "Rio Grande do Sul", "Porto Alegre", "5d",
        "Planejamento e execução de testes de software, identificação de falhas e elaboração de cenários para garantir a qualidade das aplicações."
    ),

    criarVaga(
        32, "Media House", "Redator Publicitário",
        2000, 3500, "Remoto", "Marketing", "Meio período",
        "Rio de Janeiro", "Rio de Janeiro", "5d",
        "Criação de textos publicitários, roteiros, conteúdos institucionais e campanhas de comunicação para diferentes canais digitais."
    ),

    criarVaga(
        33, "Control Finance", "Coordenador Financeiro",
        7500, 11000, "Presencial", "Financeiro", "Efetivo",
        "Santa Catarina", "Florianópolis", "5d",
        "Coordenação da equipe financeira, planejamento orçamentário e análise de indicadores econômicos e financeiros."
    ),

    criarVaga(
        34, "Energy Power", "Engenheiro Eletricista",
        7000, 10000, "Presencial", "Engenharia", "Efetivo",
        "Minas Gerais", "Belo Horizonte", "5d",
        "Desenvolvimento e acompanhamento de projetos elétricos, análise técnica de instalações e manutenção de sistemas industriais."
    ),

    criarVaga(
        35, "Customer Lab", "Analista de Customer Success",
        3500, 5500, "Remoto", "Relacionamento", "Efetivo",
        "Santa Catarina", "Criciúma", "6d",
        "Acompanhamento da jornada dos clientes, identificação de oportunidades de melhoria e desenvolvimento de estratégias de retenção."
    ),

    criarVaga(
        36, "Visual Motion", "Editor de Vídeo",
        2200, 3800, "Remoto", "Design", "Meio período",
        "Rio de Janeiro", "Niterói", "6d",
        "Edição de vídeos institucionais e promocionais, criação de animações e produção de conteúdos audiovisuais para plataformas digitais."
    ),

    criarVaga(
        37, "Logistics Global", "Coordenador de Operações",
        5000, 7500, "Presencial", "Gestão", "Efetivo",
        "Paraná", "Curitiba", "6d",
        "Coordenação de processos operacionais, acompanhamento de equipes e implementação de melhorias de produtividade."
    ),

    criarVaga(
        38, "Retail Connect", "Assistente Comercial",
        1800, 2500, "Presencial", "Comercial", "Temporário",
        "Rio Grande do Sul", "Pelotas", "6d",
        "Atendimento aos clientes, elaboração de propostas comerciais e suporte à equipe de vendas durante períodos de maior demanda."
    ),

    criarVaga(
        39, "Data Lab", "Estagiário de Ciência de Dados",
        1800, 2500, "Híbrido", "Tecnologia", "Estágio",
        "São Paulo", "São Paulo", "7d",
        "Auxílio na análise exploratória de dados, desenvolvimento de visualizações e construção de modelos estatísticos utilizando Python."
    ),

    criarVaga(
        40, "People Growth", "Coordenador de Recursos Humanos",
        6000, 9000, "Híbrido", "Recursos Humanos", "Efetivo",
        "Rio de Janeiro", "Rio de Janeiro", "7d",
        "Coordenação de processos de gestão de pessoas, desenvolvimento de lideranças e planejamento de estratégias de desenvolvimento organizacional."
    )

];

export default vagalist;