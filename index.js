// Personal information
const name = "Dkd";
const careerGoal = "Full-Stack Developer";

// Daily study information
const dailyHours = 3;
const studyDays = 5;

// Target hours

const targetHours = 800;

// Calculations
const weeklyHours = dailyHours * studyDays;
const monthlyHours = weeklyHours * 4;
const yearlyHours = weeklyHours * 52;
const remainingHours = targetHours - yearlyHours;

// Course

const learningPlatform = "The Odin Project";

// Display results
console.log("===== MY STUDY CALCULATOR =====");

console.log(`Name: ${name}`);
console.log(`Career Goal: ${careerGoal}`);

console.log(`Daily Study: ${dailyHours} hours`);
console.log(`Weekly Study: ${weeklyHours} hours`);
console.log(`Monthly Study: ${monthlyHours} hours`);
console.log(`Yearly Study: ${yearlyHours} hours`);
console.log(`My yearly target is ${targetHours} hours.`);
console.log(`Remaining hours: ${remainingHours}`);
console.log(`Learning Platform: ${learningPlatform}`);
