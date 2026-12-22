
interface CohortMember {
  name: string;
  location: string;
  goals: string[];
  githubUrl?: string;
}

const member: CohortMember = {
  name: "Mathias Loyo",
  location: "Kenya",
  goals: [
    "Become a professional software engineer",
    "Improve my coding and problem-solving skills",
    "Build applications that solve real-world problems"
  ],
  githubUrl: "https://github.com/Loyo297"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
