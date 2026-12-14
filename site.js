/**
 * Portfolio content.
 * Edit this file, save, and refresh the page.
 * Duplicate a project object to add another one. Delete the template when you are done with it.
 */
window.SITE = {
  name: "Simon Wautelet",
  role: "Gameplay Programmer",
  location: "Ecaussines, Belgium",
  availability: "Open to opportunities",
  email: "symonwautelet@gmail.com",
  github: "https://github.com/swautelet",
  links: [
    { label: "GitHub", href: "https://github.com/swautelet" },
    { label: "Email", href: "mailto:symonwautelet@gmail.com" }
  ],
  summary:
    "C++ programmer with experience across large-scale banking systems and cross-platform game development. I enjoy turning complex technical problems into reliable gameplay and engine features.",
  focus: ["Gameplay", "Porting", "Engine & Tools"],
  about: [
    "I began my career at Clearstream, developing C++ software in a large, established codebase within a regulated financial environment. This experience strengthened my ability to write maintainable code, investigate production issues, and work carefully across complex systems.",
    "I am now applying that foundation to the video game industry by porting Fiesta Online to consoles at Firefalcom. I have worked in both large and small teams and am comfortable debugging, profiling, and adapting existing code for Linux, Windows, Xbox, Nintendo Switch, PlayStation 4, and PlayStation 5.",
    "I am primarily a C++ programmer, with additional experience in C, Python, JavaScript, PHP, SQL, and Java through professional and personal projects."
  ],
  skills: [
    {
      title: "Languages",
      items: ["C++", "C", "Python", "JavaScript", "PHP", "SQL", "Java"]
    },
    {
      title: "Game Development",
      items: ["Gameplay", "Rendering", "UI", "Console Porting"]
    },
    {
      title: "Tools",
      items: ["Visual Studio", "VS Code", "Git", "RenderDoc", "Jenkins", "Jira", "CMake", "Make"]
    }
  ],
  projects: [
    {
      title: "Fiesta Online",
      year: "2026",
      role: "Console Platform Developer",
      context: "Firefalcom",
      summary:
        "Ported a long-running PC MMO to Nintendo Switch, PlayStation 4, PlayStation 5, and Xbox using Firefalcom's Mojito framework. Reworked platform-specific DirectX and Windows code to use the cross-platform bgfx graphics API.",
      did: [
        "Investigated and fixed crash, rendering, and gameplay issues reported by QA across multiple platforms.",
        "Adapted keyboard and mouse interfaces for controller input.",
        "Designed accessible controller shortcuts and clear visual feedback to replace the limited console button set."
      ],
      tags: ["C++", "Gameplay", "Porting"],
      image: "assets/FiestaOnline.jpg",
      imageAlt: "Fiesta Online project image",
      links: [
        { label: "Repository", href: "" },
        { label: "Video or build", href: "" }
      ],
    },
    {
      title: "Doom-Inspired Rendering Engine",
      year: "2023",
      role: "Solo Developer",
      context: "Retro 2.5D game engine",
      summary:
        "Built a Doom-inspired 2.5D engine to explore rendering, performance, level loading, physics, and AI. Compared frame-rate-dependent and processor-clock-based updates to keep movement consistent across devices.",
      did: [
        "Implemented rendering through a simplified graphics API.",
        "Created a level reader for designing and testing environments.",
        "Added low- and high-resolution texture modes to compare visual quality and performance.",
        "Implemented player movement, jumping, basic physics, enemy AI, and real-time-based movement."
      ],
      tags: ["C++", "Gameplay", "Engine"],
      image: "assets/Doomlike.jpg",
      imageAlt: "Doomlike project image",
      links: [
        { label: "Repository", href: "https://github.com/swautelet/cub3d" },
        { label: "Video or build", href: "" }
      ],
    },
    {
      title: "Vulkan Graphics Engine",
      year: "2026",
      role: "Solo Developer",
      context: "Low-level rendering project",
      summary:
        "Developing a Vulkan-based graphics engine incrementally, starting from a basic triangle renderer and expanding the project with 3D rendering, resource loading, and physics.",
      did: [
        "Built the Vulkan rendering pipeline and supporting graphics infrastructure.",
        "Integrated libraries for loading 3D models and textures.",
        "Added basic physics for engine experimentation."
      ],
      tags: ["C++", "Engine"],
      image: "assets/GraphicEngine.jpg",
      imageAlt: "GraphicEngine project image",
      links: [
        { label: "Repository", href: "" },
        { label: "Video or build", href: "" }
      ],
    },
    {
      title: "Pong Web Game",
      year: "2023",
      role: "Solo Developer",
      context: "Full-stack web game",
      summary:
        "Created a browser-based Pong game with accounts, public scores, friend requests, and a separate backend for persistent game data.",
      did: [
        "Implemented real-time gameplay and game state in JavaScript.",
        "Built a separate backend for authentication, scores, and social features.",
        "Applied basic web security practices to protect backend endpoints."
      ],
      tags: ["JavaScript", "Web", "Backend"],
      image: "assets/Transcendance.jpg",
      imageAlt: "Transcendance project image",
      links: [
        { label: "Repository", href: "https://github.com/swautelet/ft_transcendance" },
        { label: "Play demo", href: "demo.html" }
      ]
    }
  ]
};
