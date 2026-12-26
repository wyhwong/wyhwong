import { Icons } from "@/components/icons";
import { Python } from "@/components/ui/svgs/python";
import { Docker } from "@/components/ui/svgs/docker";
import {
  FileText,
  GraduationCap,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

const BASE_PATH = process.env.NODE_ENV === "production" ? "/wyhwong" : "";
export const withBasePath = (path: string) => `${BASE_PATH}${path}`;

export const DATA = {
  name: "Henry Wong",
  initials: "HW",
  url: "https://wyhwong.github.io/wyhwong",
  location: "Hong Kong",
  locationLink: "https://www.google.com/maps/place/Hong+Kong",
  description:
    "Data Scientist @ IBM · MSCS @ GT · MSDS @ UT Austin",
  summary:
    "Data Scientist with 5 years of experience building probabilistic modeling, stochastic optimization, simulation, and agentic AI systems across aviation, maritime shipping, and smart buildings. Alongside industry work, I've contributed to gravitational-wave astrophysics under the LIGO Scientific Collaboration and currently exploring research in VLA robotics.",
  avatarUrl: withBasePath("/images/profile.png"),
  skills: [
    { name: "Python", icon: Python },
    { name: "PyTorch" },
    { name: "Hugging Face" },
    { name: "Gurobi & CPLEX" },
    { name: "PySpark" },
    { name: "Docker", icon: Docker },
    { name: "AWS" },
    { name: "FastAPI" },
    { name: "Agentic AI / MCP" },
    { name: "Bayesian Inference" },
    { name: "Stochastic Optimization" },
    { name: "VLA Robotics" },
    { name: "MLOps" },
  ],
  navbar: [] as { href: string; icon: LucideIcon; label: string }[],
  contact: {
    email: "wyhwong.cuhk@gmail.com",
    tel: "",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/wyhwong",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/wyhwong/",
        icon: Icons.linkedin,
        navbar: true,
      },
      "Google Scholar": {
        name: "Google Scholar",
        url: "https://scholar.google.com/citations?user=jQhSO_QAAAAJ",
        icon: GraduationCap,
        navbar: true,
      },
      Email: {
        name: "Email",
        url: "mailto:wyhwong.cuhk@gmail.com",
        icon: Icons.email,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "IBM Hong Kong",
      href: "https://www.ibm.com/",
      badges: [],
      location: "Hong Kong",
      title: "Data Scientist",
      logoUrl: withBasePath("/images/logos/ibm.svg"),
      start: "Sep 2025",
      end: "Present",
      description: "",
    },
    {
      company: "Orient Overseas Container Line (OOCL)",
      href: "https://www.oocl.com/",
      badges: [],
      location: "Hong Kong",
      title: "Associate Data Scientist",
      logoUrl: withBasePath("/images/logos/oocl.svg"),
      start: "Jun 2024",
      end: "Sep 2025",
      description:
        "Designed stochastic bunker procurement optimization models (~US$5M/yr estimated savings across 70+ vessels), bunker price forecasting (2% short-term MAPE), and multi-agent LLM document extraction workflows.",
    },
    {
      company: "Universidad de Santiago de Compostela (IGFAE / LIGO)",
      href: "https://igfae.usc.es/",
      badges: ["Research"],
      location: "Remote",
      title: "Research Assistant (Part-time)",
      logoUrl: withBasePath("/images/logos/igfae.svg"),
      start: "Aug 2021",
      end: "Jul 2026",
      description:
        "Built archeo for rapid Bayesian black-hole archaeology (100× runtime speedup) and co-authored ApJ / ApJL publications on high-mass binary black hole mergers including GW190521 and GW231123.",
    },
    {
      company: "ATAL Engineering Group",
      href: "https://www.atal.com/",
      badges: [],
      location: "Hong Kong",
      title: "Assistant R&D Engineer",
      logoUrl: withBasePath("/images/logos/atal.png"),
      start: "Aug 2023",
      end: "Jun 2024",
      description:
        "Built a quadratic HVAC setpoint optimization engine (-20% electricity consumption), survival analysis models, AWS SageMaker/Athena MLOps pipelines, and a self-correcting text-to-SQL LLM agent.",
    },
    {
      company: "Sebit Company Limited",
      href: "https://sebit.world/",
      badges: [],
      location: "Hong Kong",
      title: "Software Engineer",
      logoUrl: withBasePath("/images/logos/sebit.png"),
      start: "Jun 2022",
      end: "Aug 2023",
      description:
        "Developed IoT predictive maintenance and real-time computer vision / voice models; co-designed an automated lift-door inspector that won a Silver Medal at the 48th International Exhibition of Inventions Geneva.",
    },
  ],

  education: [
    {
      school: "Georgia Institute of Technology",
      href: "https://www.gatech.edu/",
      degree: "M.Sc. in Computer Science",
      logoUrl: withBasePath("/images/logos/gatech.svg"),
      start: "2026",
      end: "Present",
      description:
        "GPA: 4.0 / 4.0 · Specialization in Human-Computer Interaction · Seminars: Deep Reinforcement Learning and Humanoid Robotics; Physical AI: Embodied Intelligence and Real-World Interaction.",
    },
    {
      school: "The University of Texas at Austin",
      href: "https://www.utexas.edu/",
      degree: "M.Sc. in Data Science",
      logoUrl: withBasePath("/images/logos/utaustin.png"),
      start: "2024",
      end: "2026",
      description:
        "GPA: 3.97 / 4.0 · Selected electives: Deep Learning, Advances in Deep Learning, Natural Language Processing, Advanced Predictive Models, Data Science for Health Discovery and Innovation.",
    },
    {
      school: "HKU SPACE",
      href: "https://hkuspace.hku.hk/",
      degree: "Advanced Diploma in Financial Technology",
      logoUrl: withBasePath("/images/logos/hkuspace.png"),
      start: "2022",
      end: "2023",
      description:
        "Distinction · GPA: 3.58 / 4.3 · Application modules: Big Data Applications and Financial Analytics; Blockchain Applications and FinTech.",
    },
    {
      school: "The Chinese University of Hong Kong",
      href: "https://www.cuhk.edu.hk/",
      degree: "B.Sc. in Physics",
      logoUrl: withBasePath("/images/logos/cuhk.svg"),
      start: "2018",
      end: "2022",
      description:
        "Second Class Honours, Upper Division · Enrichment Stream in Theoretical Physics; Astrophysics and Particle Physics · Minor in Japanese Language.",
    },
  ],

  projects: [
    {
      title: "archeo",
      href: "https://github.com/wyhwong/archeo",
      dates: "2024 – 2026",
      active: true,
      description:
        "Open-source Python package for rapid Bayesian inference of black-hole progenitor properties and hierarchical-merger viability in gravitational-wave events.",
      technologies: ["Python", "Bayesian Inference", "PyPI", "Streamlit"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wyhwong/archeo",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Demo",
          href: "https://archeo.streamlit.app/",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Paper",
          href: "https://arxiv.org/abs/2404.00720",
          icon: <BookOpen className="size-3" />,
        },
      ],
      image: withBasePath("/images/project-archeo.jpg"),
      video: "",
    },
    {
      title: "SmolVLA Visual Robustness",
      href: "https://github.com/wyhwong/smolvla-robustness-test",
      dates: "2026",
      active: true,
      description:
        "Evaluated SmolVLA Vision-Language-Action policies on PushT robotic manipulation under Gaussian noise, blur, and brightness perturbations with an automated rollout-scoring pipeline.",
      technologies: ["PyTorch", "VLA Robotics", "LeRobot", "PushT"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wyhwong/smolvla-robustness-test",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Report",
          href: "https://github.com/wyhwong/smolvla-robustness-test/blob/b34223ebbbc2e74e76d123da8b372dc2ddb81f36/report/main.pdf",
          icon: <FileText className="size-3" />,
        },
      ],
      image: withBasePath("/images/project-smolvla.png"),
      video: "",
    },
    {
      title: "vision-trains",
      href: "https://github.com/wyhwong/vision-trains",
      dates: "2023 – 2026",
      active: true,
      description:
        "YAML-driven PyTorch & PyTorch Lightning framework for image classification and object detection with 89 TorchVision models, Grad-CAM, ONNX/INT8 export, and FastAPI deployment.",
      technologies: ["PyTorch Lightning", "Pydantic", "ONNX", "FastAPI"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wyhwong/vision-trains",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Docs",
          href: "https://wyhwong.github.io/vision-trains/",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: withBasePath("/images/classifier-trains.png"),
      video: "",
    },
    {
      title: "ClimSim Atmospheric Physics AI",
      href: "https://github.com/wyhwong/climsim-atmospheric-physics-with-ai",
      dates: "2024",
      active: true,
      description:
        "Modular PyTorch Lightning framework for the Kaggle LEAP ClimSim competition, emulating subgrid-scale atmospheric physics with MLP, CNN, Transformer, and FastKAN architectures.",
      technologies: ["PyTorch Lightning", "Parquet", "FastKAN", "Transformers"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wyhwong/climsim-atmospheric-physics-with-ai",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: withBasePath("/images/project-leap.jpg"),
      video: "",
    },
    {
      title: "SNLI Hierarchical Classification",
      href: "https://github.com/wyhwong/snli-hierarchical-classification",
      dates: "2025",
      active: true,
      description:
        "Two-stage hierarchical ELECTRA-small natural language inference model with focus learning to mitigate dataset artifacts, improving contrast-set robustness from 46.7% to 56.7%.",
      technologies: ["Hugging Face", "ELECTRA", "NLP Robustness"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wyhwong/snli-hierarchical-classification",
          icon: <Icons.github className="size-3" />,
        },
        {
          type: "Report",
          href: "https://github.com/wyhwong/snli-hierarchical-classification/blob/398b6af7671b35a0174f4fbb3a6576a513086f6e/report/main.pdf",
          icon: <FileText className="size-3" />,
        },
      ],
      image: withBasePath("/images/project-snli.png"),
      video: "",
    },
    {
      title: "CATBOT",
      href: "https://github.com/wyhwong/CATBOT",
      dates: "2023",
      active: true,
      description:
        "Containerized cloud crypto analysis & trading bot combining Hugging Face financial sentiment analysis with AutoARIMA/LightGBM/LSTM forecasting over MQTT and Slack.",
      technologies: ["Docker", "AWS", "LightGBM", "MQTT"],
      links: [
        {
          type: "GitHub",
          href: "https://github.com/wyhwong/CATBOT",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: withBasePath("/images/project-catbot.jpg"),
      video: "",
    },
  ],

  highlights: [
    {
      title:
        "Using overlap of sky localization probability maps for filtering potentially lensed pairs of gravitational-wave signals",
      dates: "Dec 2025",
      location: "First Author · Phys. Rev. D 112, 124005",
      description: "",
      image: withBasePath("/images/logos/aps.png"),
      links: [
        {
          title: "PRD Paper",
          icon: <BookOpen className="h-3.5 w-3.5" />,
          href: "https://link.aps.org/doi/10.1103/qc7y-z9hy",
        },
        {
          title: "arXiv:2112.05932",
          icon: <FileText className="h-3.5 w-3.5" />,
          href: "https://arxiv.org/abs/2112.05932",
        },
      ],
    },
    {
      title:
        "GW231123: a Binary Black Hole Merger with Total Mass 190–265 Solar Masses",
      dates: "Oct 2025",
      location: "LIGO Analysis Team Co-author · ApJL 993, L25",
      description: "",
      image: withBasePath("/images/logos/aps.png"),
      links: [
        {
          title: "ApJL Paper",
          icon: <BookOpen className="h-3.5 w-3.5" />,
          href: "https://iopscience.iop.org/article/10.3847/2041-8213/ae0c9c",
        },
        {
          title: "arXiv:2507.08219",
          icon: <FileText className="h-3.5 w-3.5" />,
          href: "https://arxiv.org/abs/2507.08219",
        },
      ],
    },
    {
      title:
        "From Offline to Online Inference: Why Serving Is Hard and How vLLM Helps",
      dates: "Mar 2026",
      location: "vLLM Hong Kong Meetup · Speaker",
      description: "",
      image: withBasePath("/images/logos/vllm.png"),
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-3.5 w-3.5" />,
          href: "https://github.com/wyhwong/RedHat-vLLM-inferencing",
        },
      ],
    },
    {
      title: "A Taste of MCP Architecture",
      dates: "Jun 2025",
      location: "Hong Kong Python User Group Workshop · Speaker",
      description: "",
      image: withBasePath("/images/mcp.png"),
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-3.5 w-3.5" />,
          href: "https://github.com/wyhwong/HKPUG-MCP-Workshop",
        },
      ],
    },
    {
      title: "Time to Skip Tedious Steps – Spare Efforts with PyTorch Lightning",
      dates: "Nov 2024",
      location: "PyCon Hong Kong 2024 · Speaker",
      description: "",
      image: withBasePath("/images/logos/lightning.svg"),
      links: [
        {
          title: "GitHub",
          icon: <Icons.github className="h-3.5 w-3.5" />,
          href: "https://github.com/wyhwong/PyConHK2024-PyTorch-Lightning",
        },
      ],
    },
  ],
} as const;
