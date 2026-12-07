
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
    "Become a skilled software engineer",
    "Improve my programming and problem-solving skills",
    "Build useful applications that solve real-world problems"
  ],
  githubUrl: "https://github.com/YOUR-GITHUB-USERNAME"
};

function introduce(member: CohortMember): string {
  return `Hello, my name is ${member.name}, I am from ${member.location}, and my goals are to ${member.goals.join(", ")}.`;
}

console.log(introduce(member));
