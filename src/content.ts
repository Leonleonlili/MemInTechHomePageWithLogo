import type { Locale, NavItem, RouteId, SectionId, SiteCopy } from "./types";

export const routeIds: RouteId[] = [
  "home",
  "technology",
  "products",
  "applications",
  "news",
  "downloads",
  "about",
  "careers",
];

export const sectionIds: SectionId[] = routeIds;

export const routePaths: Record<RouteId, string> = {
  home: "/",
  technology: "/technology",
  products: "/products",
  applications: "/applications",
  news: "/news",
  downloads: "/downloads",
  about: "/about",
  careers: "/careers",
};

export const siteCopy: Record<Locale, SiteCopy> = {
  zh: {
    nav: {
      home: "首页",
      technology: "核心技术",
      products: "核心产品",
      applications: "应用领域",
      news: "新闻中心",
      downloads: "下载中心",
      about: "关于我们",
      careers: "加入我们",
    },
    hero: {
      eyebrow: "Compute-in-Memory AI Chip",
      title: "梦忆科技 MemInTech，未来存算一体的核心引领者",
      titleLines: ["梦忆科技 MemInTech", "未来存算一体的", "核心引领者"],
      subtitle:
        "面向下一代 AI 推理与边缘智能，探索存储与计算深度融合的芯片架构，让智能计算在能效、延迟与部署形态上进入新的阶段。",
      primaryCta: "探索核心技术",
      secondaryCta: "商务合作请联系团队",
      proofPoints: ["存算一体架构", "软硬协同优化", "面向边缘智能"],
    },
    technology: {
      eyebrow: "Core Technology",
      title: "以架构创新突破智能计算能效边界",
      description:
        "梦忆科技聚焦存算一体芯片方向，从数据搬移、算子执行到系统软件协同，构建面向未来 AI 负载的高能效计算基础。",
      items: [
        {
          title: "存算一体架构",
          meta: "Architecture",
          description:
            "将关键计算路径靠近存储单元，降低数据搬移开销，为高频 AI 推理任务提供更具能效优势的芯片架构方向。",
        },
        {
          title: "能效优化",
          meta: "Efficiency",
          description:
            "围绕算力、带宽、功耗与延迟进行协同设计，服务对能耗敏感的端侧、边缘侧与专用智能计算场景。",
        },
        {
          title: "软硬协同",
          meta: "Co-design",
          description:
            "通过工具链、运行时与模型映射策略，让芯片架构能力更稳定地转化为可部署、可调优的系统能力。",
        },
      ],
    },
    products: {
      eyebrow: "Core Products",
      title: "围绕存算一体芯片构建产品平台",
      description:
        "第一阶段产品表达采用平台方向描述，便于后续替换为真实型号、规格和资料。",
      items: [
        {
          title: "存算一体 AI 芯片",
          meta: "AI Chip",
          description:
            "面向高能效推理任务的芯片平台方向，服务边缘设备、专用加速与智能终端部署需求。",
        },
        {
          title: "开发板与模组",
          meta: "Module",
          description:
            "为算法验证、系统集成与生态合作提供硬件载体，降低合作伙伴评估与适配门槛。",
        },
        {
          title: "软件工具链",
          meta: "Toolchain",
          description:
            "围绕模型部署、算子映射、性能分析与运行时调优，构建连接芯片与应用的软件能力。",
        },
      ],
    },
    applications: {
      eyebrow: "Application Fields",
      title: "面向高价值智能场景的计算底座",
      description:
        "优先聚焦具备本地推理、低延迟和能效约束的应用方向，展现存算一体芯片的战略适配价值。",
      items: [
        {
          title: "智能安防",
          meta: "Security",
          description:
            "支持本地化视频理解、目标检测与多路感知计算，帮助系统在功耗与实时性之间取得更优平衡。",
        },
        {
          title: "边缘 AI",
          meta: "Edge AI",
          description:
            "面向边缘节点、网关与智能终端，在靠近数据源的位置完成推理，减少云端依赖与传输压力。",
        },
        {
          title: "具身智能",
          meta: "Embodied AI",
          description:
            "服务机器人和智能设备中的感知、决策与控制闭环，为持续运行的智能系统提供高能效算力基础。",
        },
      ],
    },
    news: {
      eyebrow: "News Center",
      title: "公司动态与技术观察",
      description:
        "以下为正式网站结构所需的示例新闻内容，后续可替换为经确认的真实动态。",
      items: [
        {
          date: "2026.05",
          title: "梦忆科技聚焦存算一体芯片架构，探索下一代 AI 计算路径",
          summary:
            "围绕数据搬移、能效与边缘部署挑战，公司持续推进面向智能计算的新型芯片架构研究。",
        },
        {
          date: "2026.05",
          title: "从能效到部署形态：存算一体技术的产业价值观察",
          summary:
            "随着 AI 推理从云端走向边缘侧，芯片架构创新成为智能系统持续演进的重要方向。",
        },
        {
          date: "2026.05",
          title: "梦忆科技开放战略合作沟通，连接芯片、算法与场景伙伴",
          summary:
            "公司欢迎产业伙伴围绕智能安防、边缘 AI 与具身智能等方向开展前期交流。",
        },
      ],
    },
    downloads: {
      eyebrow: "Download Center",
      title: "资料中心",
      description:
        "资料入口先保留为即将开放状态，待白皮书、技术简介与产品资料完成后接入真实文件。",
      items: [
        {
          title: "存算一体技术白皮书",
          description: "系统介绍技术背景、架构方向与应用价值。",
          status: "即将开放",
        },
        {
          title: "梦忆科技技术简介",
          description: "面向投资人和战略伙伴的公司技术概览。",
          status: "即将开放",
        },
        {
          title: "产品平台资料",
          description: "介绍芯片、模组与软件工具链的产品平台方向。",
          status: "即将开放",
        },
      ],
    },
    about: {
      eyebrow: "About MemInTech",
      title: "面向未来智能计算基础设施",
      description:
        "梦忆科技关注存储、计算与 AI 系统架构的深度融合，致力于为下一代智能设备和边缘系统提供更高能效的计算基础。",
      body:
        "网站第一版仅呈现已确认的品牌定位、技术方向和合作入口，不公开未确认的资本进展、商业伙伴、规格或地址信息。",
    },
    careers: {
      eyebrow: "Join Us",
      title: "与我们一起探索未来计算架构",
      description:
        "欢迎关注芯片架构、编译工具链、系统软件、AI 推理优化和应用落地的人才持续关注梦忆科技。",
      items: [
        {
          title: "芯片与架构",
          description: "关注存算一体架构、AI 加速和低功耗计算方向。",
        },
        {
          title: "系统与软件",
          description: "关注工具链、运行时、模型部署和性能分析方向。",
        },
        {
          title: "产业与生态",
          description: "关注战略合作、应用场景和技术生态建设方向。",
        },
      ],
    },
    collaboration: {
      title: "战略合作",
      description: "商务合作请联系团队，真实联系方式将在确认后发布。",
      action: "联系团队",
    },
    footer: {
      tagline: "未来存算一体的核心引领者",
      copyright: "Copyright © 2026 MemInTech 梦忆科技. All rights reserved.",
    },
  },
  en: {
    nav: {
      home: "Home",
      technology: "Technology",
      products: "Products",
      applications: "Applications",
      news: "News",
      downloads: "Downloads",
      about: "About",
      careers: "Careers",
    },
    hero: {
      eyebrow: "Compute-in-Memory AI Chip",
      title: "MemInTech, A Core Leader in Future Compute-in-Memory",
      titleLines: ["MemInTech", "A Core Leader in Future", "Compute-in-Memory"],
      subtitle:
        "MemInTech explores chip architectures that bring memory and computing closer together for next-generation AI inference, edge intelligence, and energy-efficient deployment.",
      primaryCta: "Explore Technology",
      secondaryCta: "Contact the team for strategic collaboration",
      proofPoints: [
        "Compute-in-memory architecture",
        "Hardware-software co-design",
        "Built for edge intelligence",
      ],
    },
    technology: {
      eyebrow: "Core Technology",
      title: "Architecture innovation for energy-efficient intelligence",
      description:
        "MemInTech focuses on compute-in-memory chip architecture, reducing data movement and coordinating hardware and software for future AI workloads.",
      items: [
        {
          title: "Compute-in-memory architecture",
          meta: "Architecture",
          description:
            "Bringing critical computation closer to memory to reduce data movement and support more efficient AI inference paths.",
        },
        {
          title: "Energy efficiency optimization",
          meta: "Efficiency",
          description:
            "Co-designing compute, bandwidth, power, and latency for deployment scenarios that are sensitive to energy and response time.",
        },
        {
          title: "Hardware-software co-design",
          meta: "Co-design",
          description:
            "Connecting chip architecture with model mapping, runtime, and tooling so platform capabilities can be evaluated and deployed.",
        },
      ],
    },
    products: {
      eyebrow: "Core Products",
      title: "A product platform around compute-in-memory chips",
      description:
        "The first site version describes platform directions and can later be updated with verified model names, specifications, and documents.",
      items: [
        {
          title: "Compute-in-memory AI chips",
          meta: "AI Chip",
          description:
            "A chip platform direction for energy-efficient inference across edge devices, dedicated acceleration, and intelligent terminals.",
        },
        {
          title: "Development boards and modules",
          meta: "Module",
          description:
            "Hardware carriers for algorithm evaluation, system integration, and partner adaptation.",
        },
        {
          title: "Software toolchain",
          meta: "Toolchain",
          description:
            "Tooling for model deployment, operator mapping, performance analysis, and runtime optimization.",
        },
      ],
    },
    applications: {
      eyebrow: "Application Fields",
      title: "A computing foundation for high-value intelligent systems",
      description:
        "MemInTech prioritizes application fields with local inference, low-latency processing, and energy constraints.",
      items: [
        {
          title: "Intelligent security",
          meta: "Security",
          description:
            "Supporting local video understanding, detection, and multi-channel perception under power and real-time constraints.",
        },
        {
          title: "Edge AI",
          meta: "Edge AI",
          description:
            "Enabling inference near data sources across edge nodes, gateways, and intelligent terminals.",
        },
        {
          title: "Embodied intelligence",
          meta: "Embodied AI",
          description:
            "Providing efficient compute foundations for perception, decision-making, and control loops in robots and smart devices.",
        },
      ],
    },
    news: {
      eyebrow: "News Center",
      title: "Company updates and technology perspectives",
      description:
        "These sample news items complete the site structure and can be replaced with verified announcements later.",
      items: [
        {
          date: "2026.05",
          title:
            "MemInTech focuses on compute-in-memory architecture for future AI computing",
          summary:
            "The company continues to explore new chip architecture directions around data movement, efficiency, and edge deployment.",
        },
        {
          date: "2026.05",
          title:
            "From efficiency to deployment: the strategic value of compute-in-memory",
          summary:
            "As AI inference moves closer to the edge, architecture innovation becomes central to the evolution of intelligent systems.",
        },
        {
          date: "2026.05",
          title:
            "MemInTech opens strategic conversations across chips, algorithms, and scenarios",
          summary:
            "The team welcomes early-stage discussions around intelligent security, edge AI, and embodied intelligence.",
        },
      ],
    },
    downloads: {
      eyebrow: "Download Center",
      title: "Resources",
      description:
        "Resource entries are marked as coming soon until verified white papers, technology briefs, and product documents are available.",
      items: [
        {
          title: "Compute-in-memory white paper",
          description:
            "A future overview of technology background, architecture direction, and application value.",
          status: "Coming soon",
        },
        {
          title: "MemInTech technology overview",
          description:
            "A future technical brief for investors and strategic partners.",
          status: "Coming soon",
        },
        {
          title: "Product platform brief",
          description:
            "A future overview of chip, module, and toolchain platform directions.",
          status: "Coming soon",
        },
      ],
    },
    about: {
      eyebrow: "About MemInTech",
      title: "Building future intelligent computing infrastructure",
      description:
        "MemInTech focuses on the convergence of memory, computing, and AI system architecture to support more energy-efficient intelligent devices and edge systems.",
      body:
        "The first website version presents only confirmed positioning, technology direction, and collaboration intent, avoiding unverified capital, partner, specification, or address claims.",
    },
    careers: {
      eyebrow: "Join Us",
      title: "Explore future computing architecture with us",
      description:
        "MemInTech welcomes talent interested in chip architecture, compiler toolchains, system software, AI inference optimization, and application ecosystems.",
      items: [
        {
          title: "Chip and architecture",
          description:
            "For work around compute-in-memory architecture, AI acceleration, and low-power computing.",
        },
        {
          title: "Systems and software",
          description:
            "For work around toolchains, runtime systems, model deployment, and performance analysis.",
        },
        {
          title: "Industry and ecosystem",
          description:
            "For work around strategic collaboration, application scenarios, and technology ecosystems.",
        },
      ],
    },
    collaboration: {
      title: "Strategic collaboration",
      description:
        "Contact the team for strategic collaboration. Verified contact channels will be published later.",
      action: "Contact team",
    },
    footer: {
      tagline: "A Core Leader in Future Compute-in-Memory",
      copyright: "Copyright © 2026 MemInTech. All rights reserved.",
    },
  },
};

export const navItems: NavItem[] = sectionIds.map((id) => ({
  id,
  path: routePaths[id],
  label: siteCopy.zh.nav[id],
}));
