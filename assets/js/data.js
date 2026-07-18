/* =========================================================================
   PORTFOLIO CONTENT — edit everything here, no HTML/CSS knowledge needed.
   Save the file and refresh the page to see your changes.
   ========================================================================= */

const portfolioData = {

  // ---------------------------------------------------------------------
  // SITE / META
  // ---------------------------------------------------------------------
  meta: {
    siteTitle: "Ashfaq Ahamed U — AI & Data Engineer",
    name: "Ashfaq Ahamed U",
    initials: "AA",
    favicon: "✦"
  },

  // ---------------------------------------------------------------------
  // HERO SECTION
  // ---------------------------------------------------------------------
  hero: {
    greeting: "whoami",
    name: "Ashfaq Ahamed U",
    roles: [
      "AI / ML Engineer",
      "Data Scientist",
      "GenAI & Agentic Systems Builder",
      "LLM Fine-Tuning Specialist"
    ],
    summary:
      "I build privacy-first LLM systems, retrieval-augmented pipelines, and autonomous multi-agent applications — and I like making messy data make sense along the way.",
    location: "Cork, Ireland",
    ctaPrimary: { label: "View Projects", href: "#projects" },
    ctaSecondary: { label: "Download Resume", href: "assets/Ashfaq_Ahamed_Resume.pdf" }
  },

  // ---------------------------------------------------------------------
  // ABOUT SECTION  (rendered inside a "cat about.md" terminal card)
  // ---------------------------------------------------------------------
  about: {
    paragraphs: [
      "I'm an AI/ML engineer currently pursuing an MSc in Data Science & Data Analytics at University College Cork — two semesters in, holding a 1:1 with a 73% aggregate — after finishing a B.Tech in Artificial Intelligence and Data Science with a First Class GPA of 8.47.",
      "Over the last two years I've worked across the AI stack — fine-tuning small language models with LoRA/PEFT, deploying quantized GGUF models, building production RAG pipelines with LangGraph, and shipping multi-agent systems that automate real engineering work.",
      "What drives me is using AI to solve hard, real problems — building and shipping deep learning models across domains, pushing the limits of what runs on consumer hardware, and turning messy research into working systems. Agentic and multi-agent systems are part of my toolkit, not the ceiling."
    ],
    facts: [
      { label: "Location", value: "Cork, Ireland" },
      { label: "Education", value: "MSc Data Science & Analytics @ UCC" },
      { label: "Focus", value: "Deep Learning · LLMs · Quantization · MLOps" },
      { label: "Status", value: "Open to opportunities" }
    ]
  },

  // ---------------------------------------------------------------------
  // SKILLS  (rendered as tag pills grouped by category)
  // ---------------------------------------------------------------------
  skills: [
    {
      category: "Languages",
      items: ["Python", "SQL", "R", "JavaScript","TypeScript", "C"]
    },
    {
      category: "AI / ML Frameworks",
      items: [
        "PyTorch", "Hugging Face", "LangChain", "LangGraph", "AutoGen",
        "Transformers","Deep Learning Models (CNN,RNN,LSTM,Autoencoders, Diffusion models)", "Scikit-Learn", "ONNX Runtime", "vLLM", "llama.cpp", "MLflow", "TensorRT-LLM"
      ]
    },
    {
      category: "Tools & Platforms",
      items: ["FastAPI", "Docker", "Pandas", "Azure", "AWS EC2 / S3", "MCP (Model Context Protocol)", "GPTQ / AWQ", "Agentic AI"]
    }
  ],

  // ---------------------------------------------------------------------
  // EXPERIENCE  (timeline)
  // ---------------------------------------------------------------------
  experience: [
    {
      role: "AI Engineer Intern",
      company: "Tickingminds",
      period: "Jan 2025 — Aug 2025",
      points: [
        "Fine-tuned privacy-focused Small Language Models (SLMs) using LoRA/PEFT, Unsloth and a custom-curated dataset; deployed a quantized GGUF model with llama.cpp, cutting dependency on external closed-source LLM APIs by an estimated 70%+.",
        "Designed and deployed a production-grade RAG pipeline using LangGraph with document retrieval and re-ranking over historical company archives, improving contextual accuracy by ~40%; deployed on AWS EC2 as part of the company's TSigma AI platform.",
        "Engineered a multi-agent Claude-based agentic testing system integrated with a custom Playwright MCP server (WebSockets + JSON-RPC); automated end-to-end test execution, ATS generation and storage to Amazon S3, cutting manual QA effort by ~60%."
      ]
    },
    {
      role: "Machine Learning Intern",
      company: "Phooldaan",
      period: "Jun 2024 — Sep 2024",
      points: [
        "Developed a hybrid image-based retrieval system combining Generative AI and Deep Learning to improve product discovery and visual search on the company's e-commerce platform.",
        "Built a multimodal search pipeline using the Gemini API for contextual image descriptions (texture, colour, decor style) plus pretrained EfficientNet CNNs for visual feature extraction, storing embeddings in a vector database.",
        "Engineered an end-to-end image search workflow combining AI-generated metadata with CNN feature embeddings, improving retrieval accuracy and reducing irrelevant results by ~45%."
      ]
    },
    {
      role: "Data Science Intern",
      company: "Cognifyz Technologies",
      period: "Jan 2024 — Feb 2024",
      points: [
        "Performed end-to-end data exploration and preprocessing on a 10k+ record restaurant dataset, including missing-value handling and data type conversions.",
        "Analysed the distribution of the 'Aggregate rating' target variable and numeric features to surface class imbalances, improving analytical reporting efficiency by ~25%.",
        "Explored categorical variables to identify top cuisines and cities, surfacing regional dining preferences and trends."
      ]
    }
  ],

  // ---------------------------------------------------------------------
  // PROJECTS  (rendered as cards — leave "github"/"demo" empty string to
  // hide that button)
  // ---------------------------------------------------------------------
  projects: [
    {
      title: "QuantCeiling — Benchmarking LLM Serving Limits on Consumer-Grade GPU",
      description:
        "A quantization benchmark harness for the Qwen2.5 family (1.5B–32B) on a single RTX 3090 (24GB), producing GPTQ, AWQ, INT8, and GGUF Q4_K_M variants to map the VRAM/quality tradeoff and identify where 4-bit quantization becomes mandatory. Features a pluggable BaseServingBackend abstraction unifying HuggingFace Transformers, vLLM, llama.cpp, and TensorRT-LLM for apples-to-apples throughput, TTFT/ITL, and joules-per-1,000-token comparisons across frameworks.",
      tech: ["Python", "PyTorch", "GPTQ", "AWQ", "GGUF", "vLLM", "llama.cpp", "TensorRT-LLM", "CUDA",],
      github: "https://github.com/Ashfaq9112/LLM-serving-Benchmarking",
      demo: "",
      featured: true
    },
    {
      title: "MCP Playwright Server & Agent",
      description:
        "A multi-agent automated testing system built around a custom Playwright MCP server, enabling autonomous end-to-end test execution and ATS (Automated Test Script) generation — cutting manual QA effort significantly.",
      tech: ["Python", "Node.js", "WebSockets", "JSON-RPC", "Claude", "MCP", "AWS S3"],
      github: "",
      demo: "",
      featured: true
    },
    {
      title: "Autonomous Planetary Anomaly Detection",
      description:
        "A comparative anomaly-detection framework using Convolutional and Variational Autoencoders on NASA Curiosity Rover Mars terrain data, using reconstruction-error novelty detection to flag geological anomalies. Best model optimized via Post-Training Quantization and exported to ONNX for efficient inference.",
      tech: ["PyTorch", "Autoencoders", "ONNX Runtime", "Computer Vision"],
      github: "https://github.com/Ashfaq9112/Anomaly-Detection-on-Mars-Surface-Images-using-Autoencoders",
      demo: "",
      featured: true
    },
    {
      title: "Autonomous Multi-Agent AI Investment Advisor",
      description:
        "A multi-agent investment analysis system where specialized agents collaboratively retrieve financial metrics, analyse real-time market news, and generate autonomous investment insights.",
      tech: ["AutoGen", "FastAPI", "Python", "yfinance", "Docker"],
      github: "https://github.com/Ashfaq9112/Investment_analyst_agent_dockerised",
      demo: "",
      featured: true
    },
    {
      title: "ArchiVision — Architectural Image Retrieval",
      description:
        "A hybrid image-retrieval system for architectural designs combining AI-generated semantic metadata with deep visual embeddings for similarity-based search.",
      tech: ["Python", "TensorFlow", "Gemini API", "EfficientNet", "Pinecone"],
      github: "",
      demo: "",
      featured: true
    },
    {
      title: "LSTM vs Transformer for Image Captioning",
      description:
        "A comparative study evaluating CNN-encoder image captioning with LSTM vs Transformer decoders, analysing the impact of architectural choices on caption quality and generation performance.",
      tech: ["PyTorch", "Transformers", "Hugging Face", "TensorBoard"],
      github: "https://github.com/Ashfaq9112/LSTM-vs-Transformer-Image-Captioning",
      demo: "",
      featured: true

    }
  ],

  // ---------------------------------------------------------------------
  // EDUCATION
  // ---------------------------------------------------------------------
  education: [
    {
      school: "University College Cork, Ireland",
      degree: "MSc Data Science and Data Analytics",
      period: "Current",
      details: "Coursework: Statistical Modeling, Machine Learning, Complex Systems, Optimization · 1:1, Agg.73%"
    },
    {
      school: "St. Joseph's College of Engineering, Chennai, India",
      degree: "B.Tech, Artificial Intelligence and Data Science",
      period: "Apr 2021 — Apr 2025",
      details: "Cumulative GPA: 8.47 (First Class) · Coursework: Data Analysis, Machine Learning, AI, Data Science"
    }
  ],

  // ---------------------------------------------------------------------
  // ACHIEVEMENTS & CERTIFICATIONS
  // ---------------------------------------------------------------------
  achievements: [
    "Rank Holder in University Semester Exams (AI & Data Science Dept., 2021–2025)",
    "College Symposium Event Coordinator — 'Data Relay 2024'",
    "Finalist, Smart India Hackathon 2022 (nationwide Indian government initiative)"
  ],

  certifications: [
    "Microsoft Azure Fundamentals (AZ-900)",
    "Python for Data Science — NPTEL (79%, Elite-Silver)",
    "Learning Analytics Tool — NPTEL (83%, Elite-Silver)",
    "Neural Networks and Deep Learning — DeepLearning.AI",
    "Preparing Data for Analysis with Microsoft",
    "SQL (Intermediate) — HackerRank",
    "Python: A Practical Guide — Infosys Springboard"
  ],

  // ---------------------------------------------------------------------
  // ONGOING RESEARCH  (edit titles, descriptions, tags, link)
  // ---------------------------------------------------------------------
  ongoingResearch: [
    
    {
      title:       "Compression and Comparison of LLM models using Geometrical methods",
      subtitle:    "Dissertation",
      status:      "Ongoing",
      description: "Comparing LLM compression methods based on hessian approximation, rotational method with our geometrical based method 'Gamme-Prac'",
      tags:        ["Quantization", "Hessian Approx.", "Rotational Based methods", "Gamma-Prac"],
      link:        ""
    },
    
  ],

  // ---------------------------------------------------------------------
  // CONTACT / SOCIAL
  // ---------------------------------------------------------------------
  contact: {
    email: "u.ashfaqahamed@gmail.com",
    socials: [
      { name: "GitHub", url: "https://github.com/Ashfaq9112", icon: "github" },
      { name: "LinkedIn", url: "https://www.linkedin.com/in/ashfaq-ahamed", icon: "linkedin" },
      { name: "Email", url: "mailto:u.ashfaqahamed@gmail.com", icon: "mail" }
    ]
  }
};
