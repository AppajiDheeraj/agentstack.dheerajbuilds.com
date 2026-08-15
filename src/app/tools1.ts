export type Tool = readonly [name: string, url: string];

type Category = {
  title: string;
  columns: readonly (readonly Tool[])[];
  wide?: boolean;
};

export const categories = [
  {
    title: "Inspiration",
    wide: true,
    columns: [
      [
        ["60fps", "https://60fps.design/"],
        ["Awwwards", "https://www.awwwards.com/"],
        ["Cosmos", "https://www.cosmos.so/"],
        ["Curated Design", "https://www.curated.design/"],
        ["Design Spells", "https://www.designspells.com/"],
        ["Game UI Database", "https://www.gameuidatabase.com/"],
        ["Godly", "https://godly.website/"],
        ["HUDS+GUIS", "https://www.hudsandguis.com/"],
        ["Interface In Game", "https://interfaceingame.com/"],
        ["Layers", "https://layers.to/explore"],
        ["loadmo.re", "https://loadmo.re/"],
      ],
      [
        ["Minimal Gallery", "https://minimal.gallery/"],
        ["Minimum", "https://mnmm.xyz/"],
        ["Mobbin", "https://mobbin.com/"],
        ["Pinterest", "https://pinterest.com/"],
        ["Rebrand", "https://www.rebrand.gallery/"],
        ["Saaspo", "https://saaspo.com/"],
        ["Same Energy", "https://same.energy/"],
        ["SearchSystem", "https://searchsystem.co/"],
        ["SEESAW", "https://www.seesaw.website/"],
        ["SOOT SPIRAL", "https://spiral.soot.com/spiral"],
        ["Supahero", "https://www.supahero.io/"],
      ],
    ],
  },
  { title: "AI Agents", columns: [[
    ["Bolt.new", "https://bolt.new/"], ["Claude Code", "https://claude.com/product/claude-code"],
    ["Cline", "https://cline.bot/"], ["Cursor", "https://www.cursor.com/"],
    ["OpenAI Codex", "https://openai.com/codex/"], ["Skills", "https://skills.sh/"],
    ["v0 by Vercel", "https://v0.dev/"], ["Windsurf", "https://codeium.com/windsurf"],
    ["Zed", "https://zed.dev/agentic"],
  ]] },
  { title: "AI Code", columns: [[
    ["Bolt.new", "https://bolt.new/"], ["Claude Code", "https://claude.com/product/claude-code"],
    ["Cline", "https://cline.bot/"], ["Cursor", "https://www.cursor.com/"],
    ["OpenAI Codex", "https://openai.com/codex/"], ["Skills", "https://skills.sh/"],
    ["v0 by Vercel", "https://v0.dev/"], ["Windsurf", "https://codeium.com/windsurf"],
    ["Zed", "https://zed.dev/agentic"],
  ]] },
  { title: "Components", columns: [[
    ["21st.dev", "https://21st.dev/"], ["Component Gallery", "https://component.gallery/"],
    ["Cursify", "https://cursify.vercel.app/"], ["Fancy Components", "https://www.fancycomponents.dev/"],
    ["Framer University Resources", "https://framer.university/resources"],
    ["Motion Primitives", "https://motion-primitives.com/"], ["NumberFlow", "https://number-flow.barvian.me/"],
    ["React Bits", "https://www.reactbits.dev/"], ["shadcn/ui", "https://ui.shadcn.com/"],
  ]] },
  { title: "Web Utility", columns: [[
    ["Color.review", "https://color.review/"], ["Easing Editor", "https://animejs.com/easing-editor"],
    ["Easing Functions", "https://easings.net/"], ["Easing Gradients", "https://larsenwork.com/easing-gradients/"],
    ["OKLCH Color Picker", "https://oklch.com/"], ["Ray.so", "https://ray.so/"],
    ["RegExr", "https://regexr.com/"], ["SVGOMG", "https://jakearchibald.github.io/svgomg/"],
    ["ui.camera", "https://ui.camera/"],
  ]] },
  { title: "Desktop Utility", columns: [[
    ["Claude Cowork", "https://claude.com/product/cowork"], ["Deskflow", "https://deskflow.org/"],
    ["Granola", "https://www.granola.ai/"], ["LocalSend", "https://localsend.org/"],
    ["Raycast", "https://www.raycast.com/"], ["Warp", "https://www.warp.dev/"],
    ["Wispr Flow", "https://wisprflow.ai/"],
  ]] },
  { title: "Video & Capture", columns: [[
    ["DaVinci Resolve", "https://www.blackmagicdesign.com/products/davinciresolve"],
    ["LosslessCut", "https://mifi.no/losslesscut/"],
    ["NVIDIA ShadowPlay", "https://www.nvidia.com/en-us/software/nvidia-app/#shadowplay"],
    ["OBS Studio", "https://obsproject.com/"], ["OpenCut", "https://opencut.app/"],
    ["Parsec", "https://parsec.app/"], ["Recordly", "https://recordly.dev/"],
    ["Screen Studio", "https://screen.studio/"], ["ShareX", "https://getsharex.com/"],
  ]] },
  { title: "Whiteboard", columns: [[
    ["Excalidraw", "https://excalidraw.com/"], ["FigJam", "https://www.figma.com/figjam/"],
    ["Miro", "https://miro.com/"], ["Muse", "https://museapp.com/"], ["tldraw", "https://www.tldraw.com/"],
  ]] },
  { title: "Organization", columns: [[
    ["AFFiNE", "https://affine.pro/"], ["Are.na", "https://www.are.na/"], ["Eagle", "https://en.eagle.cool/"],
    ["Linear", "https://linear.app/"], ["Obsidian", "https://obsidian.md/"], ["Trello", "https://trello.com/"],
  ]] },
  { title: "Fonts", columns: [[
    ["Best Free Fonts", "https://bestfreefonts.com/"], ["Fonts In Use", "https://fontsinuse.com/"],
    ["Fontshare", "https://www.fontshare.com/"], ["Free Faces", "https://www.freefaces.gallery/"],
    ["UNCUT", "https://uncut.wtf/"],
  ]] },
  { title: "Visual", columns: [[
    ["Bitspace", "https://bitspace.sh/"], ["cables", "https://cables.gl/"], ["Nodes", "https://nodes.io/"],
    ["NodeToy", "https://nodetoy.co/"], ["ShaderToy", "https://www.shadertoy.com/"],
    ["TouchDesigner", "https://derivative.ca/"], ["Unicorn.studio", "https://www.unicorn.studio/"],
  ]] },
  { title: "Interface", columns: [[
    ["Figma", "https://figma.com/"], ["Framer", "https://www.framer.com/"], ["Paper", "https://paper.design/"],
    ["Penpot", "https://penpot.app/"], ["Rive", "https://rive.app/"],
    ["Stitch by Google Labs", "https://stitch.withgoogle.com/"],
  ]] },
  { title: "Motion", columns: [[
    ["Cavalry", "https://cavalry.scenegroup.co/"], ["Jitter", "https://jitter.video/"],
    ["Lottie Creator", "https://lottiefiles.com/lottie-creator"], ["Lottielab", "https://www.lottielab.com/"],
    ["Theatre.js", "https://www.theatrejs.com/"],
  ]] },
  { title: "Audio", columns: [[
    ["ElevenLabs", "https://elevenlabs.io/"], ["FMOD", "https://www.fmod.com/"],
    ["Splice", "https://splice.com/features/sounds"],
  ]] },
  { title: "Volumetric", columns: [[
    ["Depthkit", "https://www.depthkit.tv/"], ["KIRI Engine", "https://www.kiriengine.app/"],
    ["Luma AI", "https://lumalabs.ai/interactive-scenes"], ["Polycam", "https://poly.cam/"],
    ["RealityScan", "https://www.unrealengine.com/en-US/realityscan"], ["SuperSplat Editor", "https://superspl.at/editor"],
  ]] },
  { title: "3D", columns: [[
    ["Bezi", "https://www.bezi.com/"], ["Blender", "https://www.blender.org/"], ["Houdini", "https://www.sidefx.com/"],
    ["Spline", "https://spline.design/"], ["Womp", "https://womp.com/"],
  ]] },
  { title: "glTF", columns: [[
    ["gltfjsx", "https://github.com/pmndrs/gltfjsx"],
    ["gltfpack", "https://github.com/zeux/meshoptimizer/blob/master/gltf/README.md"],
    ["Needle Viewer", "https://viewer.needle.tools/"],
  ]] },
  { title: "Digital Fashion", columns: [[
    ["CLO", "https://www.clo3d.com/"], ["Marvelous Designer", "https://www.marvelousdesigner.com/"],
    ["Style3D", "https://www.linctex.com/"],
  ]] },
  { title: "Research", columns: [[
    ["ChatGPT", "https://chatgpt.com/"], ["Google Gemini", "https://gemini.google.com/"],
    ["NotebookLM", "https://notebooklm.google/"],
  ]] },
  { title: "Browser", columns: [[
    ["Arc", "https://arc.net/"], ["Brave", "https://brave.com/"],
    ["Firefox", "https://www.mozilla.org/firefox/new/"], ["Zen", "https://zen-browser.app/"],
  ]] },
  { title: "Emoji", columns: [[["MakeEmoji", "https://makeemoji.com/"]]] },
] satisfies readonly Category[];
