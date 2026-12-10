/**
 * Portfolio content.
 * Edit this file, save, and refresh the page.
 * Duplicate a project object to add another one. Delete the template when you are done with it.
 */
window.SITE = {
  name: "Simon Wautelet",
  role: "gameplay programmer",
  location: "Ecaussines, Belgium",
  availability: "looking for work",
  email: "symonwautelet@gmail.com",
  github: "https://github.com/swautelet",
  links: [
    { label: "GitHub", href: "https://github.com/swautelet" },
    { label: "Email", href: "mailto:symonwautelet@gmail.com" }
  ],
  summary:
    "I love to build new world or debug axisting problem. I have a strong logic and a passion for videogame.",
  focus: ["Gameplay", "Engine", "interface"],
  about: [
    "I have experience with coding in c++ reliable code in the long run i started in the banking industry with large scale codebase and now i began working in videogame by porting videogame from pc to consoles.",
    "I learned visual studio visual studio code sql and am familiar with linux, windows, xbox, switch 1 and 2, ps4, ps5. I worked in a big team and in small team and always find my place in it. I mainly code in c++ but learn and used other language as needed for small side projects like python, php, javascript, java."
  ],
  skills: [
    {
      title: "Languages",
      items: ["C", "C++", "python" , "javascript", "php"]
    },
    {
      title: "Games",
      items: ["Gameplay", "Rendering", "interface"]
    },
    {
      title: "Tools",
      items: ["Git", "renderdoc", "Jenkins", "Jira", "CMake", "Make"]
    }
  ],
  projects: [
    {
      title: "Fiesta Online",
      year: "2026",
      role: "platform developper",
      context: "part of the team in firefalcom",
      summary:
        "we were working on porting fiesta online from pc to all console platform switch ps4 and xbox. We were using the framework developped by firefalcom Mojito to correct the code and moake it works on all supports. as the original version were based on directx and windows and we changed it to use bgfx and being system agnostic.",
      did: [
        "I solved issues as they were reported by ou QA. Whatever if they were visual issues, crash or gameplay.",
        "I created new interfaces to use with a controller instead of the keyboard and mouse.",
        "I solved the lack of number of button with combination easily accessible with the controller and visual highlight to go with it and make the whole more readable."
      ],
      tags: ["C++", "Gameplay"],
      image: "assets/FiestaOnline.jpg",
      imageAlt: "Fiesta Online project image",
      links: [
        { label: "Repository", href: "work private and still in progress" },
        { label: "Video or build", href: "" }
      ],
    },
    {
      title: "Doomlike",
      year: "2023",
      role: "solo developer ",
      context: "basic project to build a retro doomlike graphic engine",
      summary:
        "I wanted to learn how a small graphic engine like doom could work so efficiently it can run on any device from nowaday. So I started to build my own and see what I can do with it like add high resolution texture and such. I learned a lot about how to optimize the code and the graphic pipeline to make it run smoothly.",
      did: [
        "I used a simplified graphic api to implement the rendering functionality.",
        "I created a basic level reader to design and test levels.",
        "I added options to use high or low level texture resolution and see how it impact the performance and the visual quality.",
        "Only the basic version is public as i made it private as i improved on it and continued working on it on another repo.",
        "There is a basic version running synchronised on the framerate and another one synchronised on eal time following the processor clock to make it run at the same speed on any devide. I also added a basic physics engine to make the player move and jump in a more realistic way even though the shooting is still in 2d and the player can only move in 2d. I also added a basic AI to make the enemies move and shoot at the player."
      ],
      tags: ["C++", "Gameplay"],
      image: "assets/Doomlike.jpg",
      imageAlt: "Doomlike project image",
      links: [
        { label: "Repository", href: "https://github.com/swautelet/cub3d" },
        { label: "Video or build", href: "" }
      ],
    },
    {
      title: "Graphic engine ",
      year: "2026",
      role: "solo developer ",
      context: "making a basic graphic engine on vulkan and improving progressively on it",
      summary:
        "I work on my own graphic engine to touch every step of rendering using vulkan api. I work on it to slowly add functionnality. I started with a basic version that can render a triangle and then i added more and more functionnality to it. I learned a lot about how to optimize the code and the graphic pipeline to make it run smoothly.",
      did: [
        "I learn about vulkan api and its capabilities.",
        "I use libbraries to read files for 3d model and texture.",
        "I added a basic physics engine.",
      ],
      tags: ["C++", "Engine"],
      image: "assets/GraphicEngine.jpg",
      imageAlt: "GraphicEngine project image",
      links: [
        { label: "Repository", href: "private repository" },
        { label: "Video or build", href: "" }
      ],
    },
    {
      title: "Pong in javascript",
      year: "2023",
      role: "solo developer ",
      context: "making a basic wbesite with a simple game and a backend to keep score and accounts.",
      summary:
        "I worked on a website to implement a simple game with a backend for keeping score and accounts working like a social network with friend request and public score. ",
      did: [
        "I learned about web development and how to implement a simple game in a website.",
        "I made a backend separated from the frontend to keep score and accounts.",
        "I learned about basic websecurity and how to protect the backend from attacks.",
      ],
      tags: ["C++", "web game"],
      image: "assets/Transcendance.jpg",
      imageAlt: "Transcendance project image",
      links: [
        { label: "Repository", href: "https://github.com/swautelet/ft_transcendance" },
        { label: "Play demo", href: "demo.html" }
      ]
    }
  ]
};
