// Candidate information
const candidateName = "Dkd";
const age = 17;
const experience = 3;
const knowsJavaScript = false;
const knowsReact = true;

// Display candidate information
console.log("===== JOB ELIGIBILITY CHECKER =====");

console.log(`Candidate: ${candidateName}`);
console.log(`Age: ${age}`);
console.log(`Experience: ${experience} year(s)`);

// Check eligibility
if (age >= 18 && experience >= 1 && knowsJavaScript) {
  console.log("Congratulations! You are eligible to apply.");
} else {
  console.log("Sorry, you do not meet all requirements.");
}

// Check frontend skills
if (knowsReact || knowsJavaScript) {
  console.log("You have at least one relevant frontend skill.");
} else {
  console.log("You need to learn a frontend skill.");
}

// Experience level
if (experience >= 5) {
  console.log("Experience Level: Senior");
} else if (experience >= 2) {
  console.log("Experience Level: Intermediate");
} else {
  console.log("Experience Level: Beginner");
}
