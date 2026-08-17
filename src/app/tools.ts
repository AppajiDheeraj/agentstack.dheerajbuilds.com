export type Tool = readonly [name: string, url: string];

type Category = {
  title: string;
  columns: readonly (readonly Tool[])[];
  wide?: boolean;
};

export const categories = [
  {
    title: "AI Agents",
    columns: [
      [
        ["OpenClaw", "https://openclaw.ai/"],
        ["Hermes Agent · Nous Research", "https://nousresearch.net/hermes-agent/"],
        ["Buzz", "https://github.com/block/buzz"],
        ["Strawberry", "https://strawberrybrowser.com"],
        ["CowAgent", "https://github.com/zhayujie/CowAgent"],
        ["Onyx", "https://onyx.app"],
        ["Vellum", "https://www.vellum.ai"],
        ["Osaurus", "https://osaurus.ai/"],
        ["Rowboat", "https://www.rowboatlabs.com/"],
        ["Lil Agents", "https://github.com/ryanstephen/lil-agents"],
        ["Goose", "https://github.com/aaif-goose/goose"],
      ],
    ],
  },
  {
    title: "Coding Agents",
    columns: [
      [
        ["OpenAI Codex", "https://openai.com/codex/"],
        ["Claude Code", "https://claude.com/product/claude-code"],
        ["Prime Agent", "https://github.com/PrimeIntellect-ai/prime-agent"],
        ["OpenCode", "https://opencode.ai/"],
        ["Pi", "https://pi.dev"],
        ["Cline", "https://cline.bot/"],
        ["Cursor", "https://www.cursor.com/"],
        ["MiMo Code", "https://github.com/XiaomiMiMo/MiMo-Code"],
        ["Grok Build", "https://github.com/xai-org/grok-build"],
        ["Gemini CLI", "https://github.com/google-gemini/gemini-cli"],
        ["Devin", "https://devin.ai/"],
      ],
    ],
  },
  {
    title: "Agent OS",
    columns: [
      [
        ["Cloudflare OS", "https://github.com/cloudflare/cloudflare-os"],
        ["MindsHub", "https://github.com/mindsdb/mindshub"],
        ["Olares", "https://www.olares.com"],
        ["Agent OS", "https://buildermethods.com/agent-os"],
        ["GBrain", "https://github.com/garrytan/gbrain"],
        ["AgentOS · iii", "https://github.com/iii-experimental/agentos"],
        ["AgentOS · Framers", "https://github.com/framerslab/agentos"],
        ["Alook", "https://github.com/alookai/alook"],
      ]
    ]
  },
  {
    title: "Agent Interfaces & Generative UI",
    columns: [
      [
        ["OpenAI Apps SDK UI", "https://openai.github.io/apps-sdk-ui/"],
        ["OpenAI Widget Builder", "https://widgets.chatkit.studio"],
        ["OpenUI", "https://www.openui.com/"],
        ["CopilotKit", "https://docs.copilotkit.ai/"],
        ["Open Generative UI", "https://github.com/CopilotKit/generative-ui"],
        ["Vercel AI SDK UI", "https://ai-sdk.dev/docs/ai-sdk-ui"],
        ["Vercel Chat SDK", "https://chat-sdk.dev/"],
        ["Vercel json-render", "https://json-render.dev/"],
        ["AG-UI Protocol", "https://ag-ui.com/"],
        ["assistant-ui", "https://www.assistant-ui.com/"],
        ["Open Design", "https://open-design.ai/"],
      ],
    ],
  },
  {
    title: "Agent Harnesses & Orchestration",
    columns: [
      [
        ["DeepSeek Harness", "https://github.com/deepseek-ai/deepseek-harness"],
        ["Hive", "https://github.com/aden-hive/hive"],
        ["qm", "https://github.com/yc-software/qm"],
        ["KiroCrew", "https://github.com/kirodotdev/KiroCrew"],
        ["Shepherd", "https://github.com/shepherd-agents/shepherd"],
        ["Headroom", "https://headroomlabs-ai.github.io/headroom/"],
        ["Xirp · Spotify", "https://xirp.spotify.com/"],
      ],
      [
        ["Omnigent · meta-harness", "https://omnigent.ai/"],
        ["Agent Lightning", "https://github.com/microsoft/agent-lightning"],
        ["Agency Agents", "https://github.com/msitarzewski/agency-agents"],
        ["Atlas Agents", "https://github.com/agulli/atlas-agents"],
        ["iii", "https://github.com/iii-hq/iii"],
        ["Deep Agents", "https://github.com/langchain-ai/deepagents"],
        ["Temporal", "https://temporal.io/"],
      ],
    ],
  },
  {
    title: "AI Engineering Skills & Capability Packs",
    wide: true,
    columns: [
      [
        ["Skills.sh", "https://skills.sh/"],
        ["Skills · Matt Pocock", "https://github.com/mattpocock/skills"],
        ["Agent Skills · Addy Osmani", "https://github.com/addyosmani/agent-skills"],
        ["PM Skills", "https://github.com/phuryn/pm-skills"],
        ["gstack", "https://github.com/garrytan/gstack"],
        ["Superpowers", "https://github.com/obra/superpowers"],
        ["Ponytail", "https://github.com/DietrichGebert/ponytail"],
        ["Caveman", "https://github.com/JuliusBrussee/caveman"],
        ["Agent Skills Standard", "https://agentskills.io/"],
        ["OpenAI Skills", "https://github.com/openai/skills"],
        ["Google Agent Skills", "https://github.com/google/skills"],
        ["NVIDIA Agent Skills", "https://github.com/NVIDIA/skills"],
        ["GSD · Get Shit Done", "https://github.com/gsd-build/get-shit-done"],
        ["Design & Engineering Skills · Emil Kowalski", "https://github.com/emilkowalski/skills"],
        ["Marketing Skills", "https://github.com/coreyhaines31/marketingskills"],
        ["Claude SEO", "https://github.com/AgriciDaniel/claude-seo"],
        ["SEO Audit Skill", "https://github.com/southwellmedia/seo-audit"],
      ],
      [
        ["SwiftUI Agent Skill", "https://github.com/twostraws/SwiftUI-Agent-Skill"],
        ["GSAP Skills", "https://github.com/greensock/gsap-skills"],
        ["Repo to Skill", "https://github.com/shuyhere/repo-to-skill"],
        ["Paper to Code", "https://github.com/PrathamLearnsToCode/paper2code"],
        ["Agent Reach", "https://github.com/Panniantong/Agent-Reach"],
        ["Spec Kit", "https://github.com/github/spec-kit"],
        ["System Prompts & Models", "https://github.com/x1xhlol/system-prompts-and-models-of-ai-tools"],
        ["Cold Outbound Skills", "https://github.com/growthenginenowoslawski/coldoutboundskills"],
        ["Grand Slam Offer Skill", "https://github.com/itsfromgaurav/grand-slam-offer-skill"],
        ["Claude Skills Library", "https://github.com/borghei/Claude-Skills"],
        ["Skill Seekers", "https://github.com/yusufkaraaslan/Skill_Seekers/tree/development"],
        ["Humanizer", "https://github.com/blader/humanizer"],
        ["Designer Skills", "https://github.com/owl-listener/designer-skills"],
        ["OpenSEO Skills", "https://openseo.so/"],
      ],
    ],
  },
  {
    title: "Evaluation, Security & Observability",
    columns: [
      [
        ["Opik", "https://www.comet.com/site/products/opik/"],
        ["Langfuse", "https://langfuse.com/"],
        ["DeepEval", "https://deepeval.com/"],
        ["Agent QA", "https://github.com/vostride/agent-qa"],
        ["Ragas", "https://docs.ragas.io/"],
        ["Promptfoo", "https://www.promptfoo.dev/"],
        ["Braintrust", "https://www.braintrust.dev/"],
        ["Inspect AI", "https://inspect.aisi.org.uk/"],
        ["Guardrails AI", "https://www.guardrailsai.com/"],
        ["NeMo Guardrails", "https://github.com/NVIDIA/NeMo-Guardrails"],
        ["Allama · security automation", "https://github.com/digitranslab/allama"],
        ["Strix · autonomous pentesting", "https://www.strix.ai/"],
        ["NVIDIA OpenShell", "https://build.nvidia.com/openshell"],
        ["NVIDIA SkillSpector", "https://github.com/NVIDIA/SkillSpector"],
        ["Snyk Agent Scan", "https://github.com/snyk/agent-scan"],
        ["Pipelock", "https://github.com/luckyPipewrench/pipelock"],
        ["ActionRail", "https://actionrail.ai/"],
      ],
    ],
  },
  {
    title: "Frameworks for Building Agents",
    wide: true,
    columns: [
      [
        ["LangGraph", "https://www.langchain.com/langgraph"],
        ["LangChain", "https://www.langchain.com/"],
        ["Langflow", "https://www.langflow.org/"],
        ["Google Agent Development Kit", "https://google.github.io/adk-docs/"],
        ["Microsoft AutoGen", "https://microsoft.github.io/autogen/stable/"],
        ["Pydantic AI", "https://pydantic.dev/docs/ai/overview/"],
        ["Hugging Face smolagents", "https://huggingface.co/docs/smolagents/"],
        ["Agno", "https://www.agno.com/agent-framework"],
      ],
      [
        ["CrewAI", "https://www.crewai.com/open-source"],
        ["OpenAI Agents SDK", "https://openai.github.io/openai-agents-python/"],
        ["Vercel AI SDK", "https://ai-sdk.dev/"],
        ["Vercel Eve", "https://vercel.com/eve"],
        ["PraisonAI", "https://github.com/MervinPraison/PraisonAI"],
        ["NVIDIA Object-Oriented Agents", "https://github.com/NVIDIA-NeMo/labs-OO-Agents"],
        ["Mastra", "https://mastra.ai/"],
        ["Microsoft Agent Framework", "https://github.com/microsoft/agent-framework"],
      ],
    ],
  },
  {
    title: "Document Parsing, OCR & Retrieval",
    columns: [
      [
        ["LlamaIndex", "https://www.llamaindex.ai/"],
        ["Firecrawl", "https://www.firecrawl.dev/"],
        ["AnyDoc", "https://github.com/firecrawl/anydoc"],
        ["DeepSeek-OCR", "https://huggingface.co/deepseek-ai/DeepSeek-OCR"],
        ["Docling", "https://docling-project.github.io/docling/"],
        ["Unstructured", "https://unstructured.io/"],
        ["Context7", "https://context7.com/"],
        ["Airweave", "https://airweave.ai/"],
        ["OpenWiki", "https://github.com/langchain-ai/openwiki"],
        ["LLM Wiki", "https://github.com/nvk/llm-wiki"],
      ],
    ],
  },
  {
    title: "Local AI Stack",
    columns: [
      [
        ["LM Studio", "https://lmstudio.ai/"],
        ["Ollama", "https://ollama.com/"],
        ["oMLX", "https://omlx.ai/"],
        ["Apple MLX", "https://opensource.apple.com/projects/mlx/"],
        ["MLX-LM", "https://github.com/ml-explore/mlx-lm"],
        ["Unsloth Studio", "https://github.com/unslothai/unsloth"],
        ["llama.cpp", "https://github.com/ggml-org/llama.cpp"],
        ["vLLM", "https://vllm.ai/"],
        ["SGLang", "https://github.com/sgl-project/sglang"],
        ["Open WebUI", "https://openwebui.com/"],
        ["Jan", "https://jan.ai/"],
        ["vLLM-MLX", "https://github.com/waybarrios/vllm-mlx"],
        ["EXO", "https://github.com/exo-explore/exo"],
        ["BitNet", "https://github.com/microsoft/BitNet"],
        ["LMCache", "https://github.com/LMCache/LMCache"],
      ],
    ],
  },
  {
    title: "LLM Routers & Gateways",
    columns: [[
      ["LiteLLM", "https://www.litellm.ai/"],
      ["OpenRouter", "https://openrouter.ai/"],
      ["Portkey AI Gateway", "https://portkey.ai/"],
      ["RouteLLM", "https://github.com/lm-sys/RouteLLM"],
      ["Vercel AI Gateway", "https://vercel.com/ai-gateway"],
    ]],
  },
  {
    title: "Prompt Engineering & Emerging Models",
    columns: [
      [
        ["Ornith-1", "https://github.com/ornith-ai/Ornith-1"],
        ["Muse Glimmer", "https://developer.meta.com/ai/models/muse-glimmer"],
        ["Prompt Engineering", "https://github.com/NirDiamant/Prompt_Engineering"],
        ["Meta Prompt", "https://metaprompt.com/metaprompt"],
        ["Leaked System Prompt", "https://github.com/asgeirtj/system_prompts_leaks"],
      ],
    ],
  },
  {
    title: "Ambient Capture & Personal Context",
    columns: [
      [
        ["Screenpipe", "https://screenpi.pe/"],
        ["Localbird", "https://github.com/littlebirdai/localbird"],
        ["ScreenMind", "https://github.com/ayushh0110/ScreenMind"],
      ],
      [
        ["Bloom", "https://github.com/video-db/bloom"],
        ["Cap", "https://cap.so/"],
      ],
    ],
  },
  {
    title: "Vector Databases & Search",
    columns: [[
      ["Qdrant", "https://qdrant.tech/"],
      ["Pinecone", "https://www.pinecone.io/"],
      ["Weaviate", "https://weaviate.io/"],
      ["Milvus", "https://milvus.io/"],
      ["Chroma", "https://www.trychroma.com/"],
    ]],
  },
  {
    "title": "Audio, Voice & Realtime",
    "columns": [
      [
        ["MisoTTS", "https://misolabs.ai"],
        ["Fish Audio", "https://fish.audio/"],
        ["ElevenLabs", "https://elevenlabs.io/"],
        ["Chatterbox", "https://resemble.ai"],
        ["Whisper.cpp", "https://github.com/ggml-org/whisper.cpp"],
        ["Kokoro TTS", "https://github.com/hexgrad/kokoro"],
        ["LiveKit Agents", "https://livekit.io"],
        ["Deepgram", "https://deepgram.com/"],
        ["AssemblyAI", "https://www.assemblyai.com/"],
        ["Cartesia", "https://cartesia.ai/"],
        ["PlayHT", "https://play.ht/"],
      ]
    ]
  },
  {
    title: "Browser, Computer Use",
    columns: [
      [
        ["Browser Use", "https://browser-use.com/"],
        ["Stagehand", "https://www.stagehand.dev/"],
        ["TinyFish", "https://www.tinyfish.ai/"],
        ["AgentQL", "https://www.agentql.com/"],
        ["Browser Agent", "https://github.com/magnitudedev/browser-agent"],
        ["Browser Agent Template", "https://github.com/browser-use/browser-agent-template"],
        ["Computer Use Agents", "https://github.com/trycua/cua"],
        ["Bytebot", "https://github.com/bytebot-ai/bytebot"],
        ["Cloudflare Computer", "https://github.com/cloudflare/computer"],
        ["Remote Agent Browser", "https://github.com/vercel-labs/remote-agent-browser"],
        ["Video Use", "https://github.com/browser-use/video-use"],
      ],
    ],
  },
  {
    title: "Design, Whiteboarding & Productivity",
    columns: [
      [
        ["Figma", "https://www.figma.com/"],
        ["Miro", "https://miro.com/"],
        ["Excalidraw", "https://excalidraw.com/"],
        ["Obsidian", "https://obsidian.md/"],
      ],
      [
        ["Screen Studio", "https://www.screen.studio/"],
        ["OpenScreen", "https://openscreen.io/"],
        ["Wispr Flow", "https://wisprflow.ai/"],
      ],
    ],
  },
  {
    title: "General Developer Tools",
    columns: [
      [
        ["InsForge", "https://github.com/InsForge/InsForge"],
        ["Dependabot", "https://github.com/features/security/software-supply-chain"],
        ["Renovate", "https://www.mend.io/renovate/"],
        ["Imgbot", "https://github.com/marketplace/imgbot"],
        ["GitIngest", "https://gitingest.com/"],
        ["DeepWiki", "https://deepwiki.com/"],
        ["Mintlify", "https://mintlify.com/"],
        ["Docusaurus", "https://docusaurus.io/"],
      ],
    ],
  },
  {
    title: "Agent Memory & Context",
    columns: [
      [
        ["Mem0", "https://mem0.ai/"],
        ["Letta", "https://www.letta.com/"],
        ["Zep", "https://www.getzep.com/product/agent-memory/"],
        ["LangMem", "https://langchain-ai.github.io/langmem/"],
        ["Supermemory", "https://supermemory.ai/"],
        ["Cognee", "https://www.cognee.ai/"],
        ["OpenViking", "https://github.com/volcengine/OpenViking"],
        ["Agent File", "https://github.com/letta-ai/agent-file"],
        ["AgentMemory", "https://github.com/rohitg00/agentmemory"],
      ],
    ],
  },
  {
    title: "Agent Tools & Connectors",
    columns: [
      [
      ["Composio", "https://composio.dev/"],
      ["Metorial", "https://metorial.com/"],
      ["OpenConnector", "https://github.com/oomol-lab/open-connector"],
      ["Nango", "https://nango.dev/"],
      ["Pipedream Connect", "https://pipedream.com/connect"],
      ["Arcade", "https://www.arcade.dev/"],
      ["ACI", "https://github.com/aipotheosis-labs/aci"],
      ["Model Context Protocol", "https://modelcontextprotocol.io/"],
      ["FastMCP", "https://gofastmcp.com/"],
      ["Smithery", "https://smithery.ai/"],
      ["Glama", "https://glama.ai/mcp"],
    ]
  ],
  },
  {
    title: "Knowledge-Graph Builders",
    columns: [[
      ["Graphiti", "https://github.com/getzep/graphiti"],
      ["Neo4j LLM Knowledge Graph Builder", "https://neo4j.com/developer/genai-ecosystem/llm-graph-builder/"],
      ["Memgraph", "https://memgraph.com/"],
    ]],
  }
] satisfies readonly Category[];
