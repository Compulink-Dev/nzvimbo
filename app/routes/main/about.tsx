import type { Route } from "./+types/about";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Chill-Hub" },
    { name: "description", content: "Welcome to Chill-Hub!" },
  ];
}

function About() {
  return <div>About</div>;
}

export default About;
