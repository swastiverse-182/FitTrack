// ---------------- Fitness Calculator (BMI + Calories) ----------------
const fitnessForm = document.getElementById('fitnessForm');
const resultBox = document.getElementById('resultBox');

fitnessForm.addEventListener('submit', function(e) {
  e.preventDefault();

  const height = parseFloat(document.getElementById('height').value) / 100;
  const weight = parseFloat(document.getElementById('weight').value);
  const age = parseInt(document.getElementById('age').value);
  const gender = document.getElementById('gender').value;
  const activity = parseFloat(document.getElementById('activity').value);

  if (!height || !weight || !age || !gender || !activity) {
    resultBox.textContent = "Please enter all values.";
    return;
  }

  const bmi = (weight / (height * height)).toFixed(1);
  let category = '';
  if (bmi < 18.5) category = 'Underweight';
  else if (bmi < 25) category = 'Normal';
  else if (bmi < 30) category = 'Overweight';
  else category = 'Obese';

  let bmr = (gender === "male")
    ? 10 * weight + 6.25 * height * 100 - 5 * age + 5
    : 10 * weight + 6.25 * height * 100 - 5 * age - 161;

  const calories = Math.round(bmr * activity);

  resultBox.innerHTML = `
    <p><strong>BMI:</strong> ${bmi} (${category})</p>
    <p><strong>Estimated Calories:</strong> ${calories} kcal/day</p>
  `;
});

// ---------------- Workout Planner ----------------
const workoutInput = document.getElementById('workoutInput');
const addWorkoutBtn = document.getElementById('addWorkout');
const workoutList = document.getElementById('workoutList');

// Load workouts from localStorage
let workouts = JSON.parse(localStorage.getItem('workouts')) || [];
workouts.forEach(workout => addWorkoutToDOM(workout));

addWorkoutBtn.addEventListener('click', function() {
  const workout = workoutInput.value.trim();
  if (workout !== '') {
    workouts.push(workout);
    localStorage.setItem('workouts', JSON.stringify(workouts));
    addWorkoutToDOM(workout);
    workoutInput.value = '';
  }
});

function addWorkoutToDOM(workout) {
  const li = document.createElement('li');
  li.textContent = workout;

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', function() {
    li.remove();
    workouts = workouts.filter(w => w !== workout);
    localStorage.setItem('workouts', JSON.stringify(workouts));
  });

  li.appendChild(removeBtn);
  workoutList.appendChild(li);
}

// ---------------- Goal Tracker ----------------
const goalInput = document.getElementById('goalInput');
const addGoalBtn = document.getElementById('addGoal');
const goalList = document.getElementById('goalList');

// Load goals from localStorage
let goals = JSON.parse(localStorage.getItem('goals')) || [];
goals.forEach(goal => addGoalToDOM(goal.text, goal.completed));

addGoalBtn.addEventListener('click', function() {
  const goalText = goalInput.value.trim();
  if (goalText !== '') {
    const goalObj = { text: goalText, completed: false };
    goals.push(goalObj);
    localStorage.setItem('goals', JSON.stringify(goals));
    addGoalToDOM(goalObj.text, goalObj.completed);
    goalInput.value = '';
  }
});

function addGoalToDOM(text, completed) {
  const li = document.createElement('li');

  const span = document.createElement('span');
  span.textContent = text;
  if (completed) li.classList.add('completed');

  span.addEventListener('click', function() {
    li.classList.toggle('completed');
    // Update localStorage
    const index = goals.findIndex(g => g.text === text);
    if (index > -1) {
      goals[index].completed = li.classList.contains('completed');
      localStorage.setItem('goals', JSON.stringify(goals));
    }
  });

  const removeBtn = document.createElement('button');
  removeBtn.textContent = 'Remove';
  removeBtn.addEventListener('click', function() {
    li.remove();
    goals = goals.filter(g => g.text !== text);
    localStorage.setItem('goals', JSON.stringify(goals));
  });

  li.appendChild(span);
  li.appendChild(removeBtn);
  goalList.appendChild(li);
}