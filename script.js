// Load Home by default
goHome();

function goHome() {
  document.getElementById("content").innerHTML = `
    <div class="card" onclick="showExperiments()">
      📘 Experiments
    </div>
    <div class="card" onclick="showViva()">
      🎤 Viva Preparation
    </div>
    <div class="card" onclick="showTracker()">
      📊 Performance Tracker
    </div>
    <div class="card" onclick="showCalculator()">
      🧮 Scientific Calculator
    </div>
  `;
}

function showExperiments() {
  document.getElementById("content").innerHTML = `
    <h2>Experiments</h2>
    <div class="card" onclick="openExperiment()">
      Acid Base Titration
    </div>
  `;
}

function openExperiment() {
  document.getElementById("content").innerHTML = `
    <h2>Acid Base Titration</h2>
    <p><b>Theory:</b> Used to determine concentration.</p>

    <h3>Write Observation</h3>
    <textarea id="note" rows="4"></textarea>
    <button onclick="saveNote()">Save</button>
  `;
}

function saveNote() {
  let text = document.getElementById("note").value;
  localStorage.setItem("observation", text);
  alert("Saved Successfully!");
}

function showViva() {
  document.getElementById("content").innerHTML = `
    <h2>Viva Questions</h2>
    <div class="card">What is molarity?</div>
    <div class="card">Define titration.</div>
  `;
}

function showTracker() {
  let marks = localStorage.getItem("marks") || 0;

  document.getElementById("content").innerHTML = `
    <h2>Performance Tracker</h2>
    <p>Marks: ${marks}</p>
    <input type="number" id="newMarks" placeholder="Enter marks">
    <button onclick="saveMarks()">Save Marks</button>
  `;
}

function saveMarks() {
  let value = document.getElementById("newMarks").value;
  localStorage.setItem("marks", value);
  alert("Marks Saved!");
  showTracker();
}

function showCalculator() {
  document.getElementById("content").innerHTML = `
    <h2>Simple Calculator</h2>
    <input type="number" id="num1" placeholder="Number 1">
    <input type="number" id="num2" placeholder="Number 2">
    <button onclick="calculate()">Add</button>
    <p id="result"></p>
  `;
}

function calculate() {
  let a = parseFloat(document.getElementById("num1").value);
  let b = parseFloat(document.getElementById("num2").value);
  document.getElementById("result").innerText = "Result: " + (a + b);
}