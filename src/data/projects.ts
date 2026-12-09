export interface Project {
  title: string;
  blurb: string;
  role: string;
  url: string;
}

export const projects: Project[] = [
  {
    title: "Carrburritos: A Responsive Redesign",
    blurb:
      "Redesigning the Carrburritos Taqueria site across an Apple Watch, a laptop, and a large touchscreen wall display.",
    role: "Led the Apple Watch experience",
    url: "https://medium.com/@jecarr/40313a009dfd",
  },
  {
    title: "Music Through Genre and Generations",
    blurb:
      "Two experiences from one music dataset: an analytical dashboard for exploring, and a persuasive story about what artist counts really tell us.",
    role: "Data cleaning, hosting, and write-up",
    url: "https://medium.com/@memugengano/454d66346be9",
  },
  {
    title: "Relaxing Virtual Wonders Museum",
    blurb:
      "A calming VR museum of the world's wonders, built in A-Frame for Google Cardboard. Gaze at a frame to trigger narration and a slideshow.",
    role: "Built the Taj Mahal and Christ the Redeemer rooms",
    url: "https://shhendrick-design-sprint-3.netlify.app/",
  },
  {
    title: "Ice Cream Shop Redesigns",
    blurb:
      "Redesigning Carolina Cones and Seemingly Overzealous, guided by two personas, Jimmy and Laura.",
    role: "Designed homepage, menu, and About concepts for both shops",
    url: "https://medium.com/@jecarr/a-sweet-surprise-redesigning-seemingly-overzealous-carolina-cones-e287fa4d25e3",
  },
];
export const personalProjects: Project[] = [
  {
    title: "Structura",
    blurb:
      "An interactive visualizer that animates six core data structures (linked list, binary tree, graph, hash table, stack, and queue) while adding a critical lens on who designed these tools and why. Built for DIG 345: Radical Software.",
    role: "Designer and developer",
    url: "https://structura-melissa-five.vercel.app/",
  },
  {
    title: "SummerSync",
    blurb: "A management app that allows colleges summer programs office to track every on campus and off campus activities that students are participating in. Built for DIG 345: Radical Software.",
    role: "Software developer",
    url: "#", // add a repo or live link if you have one
  },
];