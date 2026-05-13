function addWorkout() {
var exercise=document.getElementById("exercise").value;
var exercise=document.getElementById("duration").value;
var exercise=document.getElementById("calories").value;
var exercise=document.getElementById("date").value;
if(!exercise || !duration || !calories || !date) return;
var table = document.querySelector("table");
var row = table.insertRow(-1);
row.insertCell(0).innerText = exercise;
row.insertCell(1).innerText = duration;
row.insertCell(2).innerText = calories;
row.insertCell(3).innerText = date;
document.querySelector("form").reset();