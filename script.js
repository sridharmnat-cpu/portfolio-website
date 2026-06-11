    function login(){
  const username = document.getElementById("username").value;
  const password = document.getElementById("password").value;

  if(username === "admin" && password === "admin123"){
    document.getElementById("dashboardSection").style.display = "block";
    document.getElementById("loginMessage").innerHTML = "";
  } else {
    document.getElementById("loginMessage").innerHTML = "Invalid Username or Password";
  }
}

function logout(){
  document.getElementById("dashboardSection").style.display = "none";
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
}

function addProject(){
  const val = document.getElementById("projectInput").value.trim();
  if(!val) return;

  const li = document.createElement("li");
  li.innerHTML = val + '<button class="delete-btn" onclick="this.parentElement.remove();updateCounts()">Delete</button>';

  document.getElementById("projectList").appendChild(li);
  document.getElementById("projectInput").value = "";

  updateCounts();
}

function addCertificate(){
  const val = document.getElementById("certificateInput").value.trim();
  if(!val) return;

  const li = document.createElement("li");
  li.innerHTML = val + '<button class="delete-btn" onclick="this.parentElement.remove();updateCounts()">Delete</button>';

  document.getElementById("certificateList").appendChild(li);
  document.getElementById("certificateInput").value = "";

  updateCounts();
}

function addSkill(){
  const val = document.getElementById("skillInput").value.trim();
  if(!val) return;

  const li = document.createElement("li");
  li.innerHTML = val + '<button class="delete-btn" onclick="this.parentElement.remove();updateCounts()">Delete</button>';

  document.getElementById("skillList").appendChild(li);
  document.getElementById("skillInput").value = "";

  updateCounts();
}

function updateCounts(){
  document.getElementById("projectCount").textContent =
    document.getElementById("projectList").children.length;

  document.getElementById("certificateCount").textContent =
    document.getElementById("certificateList").children.length;

  document.getElementById("skillCount").textContent =
    document.getElementById("skillList").children.length;
}

function loadData(){
  updateCounts();
}