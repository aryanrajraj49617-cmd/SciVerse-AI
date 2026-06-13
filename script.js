/* ==========================
   SCIVERSE AI
   script.js
========================== */

/* ---------- SECTION NAVIGATION ---------- */

function showSection(sectionId){

document.querySelectorAll(".section").forEach(section=>{
section.classList.add("hidden");
});

document.getElementById(sectionId).classList.remove("hidden");

}

/* ---------- SCIENCE LAB ---------- */

function mixChemicals(){

const chemical1 = document.getElementById("chemical1").value;
const chemical2 = document.getElementById("chemical2").value;

const resultBox = document.getElementById("chemResult");

let result = "";

if(
(chemical1 === "Hydrochloric Acid" && chemical2 === "Sodium Hydroxide") ||
(chemical2 === "Hydrochloric Acid" && chemical1 === "Sodium Hydroxide")
){
result = `
<h3>🧪 Neutralization Reaction</h3>
<p>Hydrochloric Acid + Sodium Hydroxide → Salt + Water</p>
<p>The solution becomes closer to neutral pH.</p>
`;
}
else if(
(chemical1 === "Vinegar" && chemical2 === "Baking Soda") ||
(chemical2 === "Vinegar" && chemical1 === "Baking Soda")
){
result = `
<h3>💨 Carbon Dioxide Produced</h3>
<p>Vinegar reacts with Baking Soda and releases Carbon Dioxide gas.</p>
<p>Fizzing and bubbling occur.</p>
`;
}
else{
result = `
<h3>⚠ Observation</h3>
<p>No major reaction observed.</p>
`;
}

resultBox.innerHTML = result;

}

/* ---------- AI ASSISTANT ---------- */

function askAI(){

const input = document.getElementById("aiInput").value.toLowerCase();
const responseBox = document.getElementById("aiResponse");

let answer = "I don't know that yet.";

if(input.includes("sun")){
answer = "☀️ The Sun is a star at the center of our Solar System.";
}
else if(input.includes("earth")){
answer = "🌍 Earth is the only known planet that supports life.";
}
else if(input.includes("mars")){
answer = "🔴 Mars is called the Red Planet because of iron oxide on its surface.";
}
else if(input.includes("black hole")){
answer = "🕳 A black hole has gravity so strong that even light cannot escape.";
}
else if(input.includes("galaxy")){
answer = "🌌 A galaxy is a huge collection of stars, gas, dust and dark matter.";
}
else if(input.includes("rain")){
answer = "🌧 Rain forms when water droplets in clouds become too heavy and fall.";
}
else if(input.includes("lightning")){
answer = "⚡ Lightning is a powerful electrical discharge during a storm.";
}
else if(input.includes("gravity")){
answer = "🌍 Gravity is the force that attracts objects toward each other.";
}

responseBox.innerHTML = `
<h3>🤖 SciVerse AI</h3>
<p>${answer}</p>
`;

}

/* ---------- QUIZ ---------- */

const quizQuestions = [

{
question:"Which planet is known as the Red Planet?",
answers:["Mars","Earth","Venus","Jupiter"],
correct:"Mars"
},

{
question:"What gas do plants absorb?",
answers:["Oxygen","Nitrogen","Carbon Dioxide","Hydrogen"],
correct:"Carbon Dioxide"
},

{
question:"What is the unit of electric current?",
answers:["Volt","Ohm","Ampere","Watt"],
correct:"Ampere"
},

{
question:"Which star is at the center of our Solar System?",
answers:["Polaris","Sirius","Sun","Betelgeuse"],
correct:"Sun"
},

{
question:"What is H₂O?",
answers:["Salt","Hydrogen","Water","Oxygen"],
correct:"Water"
}

];

let currentQuestion = 0;
let score = 0;

function loadQuestion(){

const q = quizQuestions[currentQuestion];

document.getElementById("question").innerText = q.question;

const answersDiv = document.getElementById("answers");

answersDiv.innerHTML = "";

q.answers.forEach(answer=>{

const btn = document.createElement("button");

btn.innerText = answer;

btn.onclick = function(){

if(answer === q.correct){

score++;
alert("✅ Correct!");

}else{

alert("❌ Wrong!\nCorrect Answer: " + q.correct);

}

document.getElementById("score").innerText =
"Score: " + score;

};

answersDiv.appendChild(btn);

});

}

function nextQuestion(){

currentQuestion++;

if(currentQuestion >= quizQuestions.length){

document.getElementById("question").innerHTML =
"🏆 Quiz Completed!";

document.getElementById("answers").innerHTML = "";

document.getElementById("score").innerHTML =
"Final Score: " +
score +
" / " +
quizQuestions.length;

return;
}

loadQuestion();

}

/* ---------- START QUIZ ---------- */

loadQuestion();