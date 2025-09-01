let color = ["item","euclid","euclid","euclid","safe","safe"]

// Fetch the JSON data and populate the nav menu with monster names
function loadNavMenu() {
  fetch("json/scp_info.json")
    .then((response) => response.json())
    .then((data) => {
      const navMenu = document.getElementById("expand");
      // Iterate through each SCP and create a link
      data.forEach((scp) => {
        const link = document.createElement("div");
        link.className = "column-2 hover-text-danger"
        link.href = `#${scp.item}_`;
        link.textContent = scp.item;
        link.onclick = function (event) {
          event.preventDefault(); // Prevent default anchor behavior
          loadSCP(scp); // Load the specific SCP content
        };
        navMenu.appendChild(link);
      });
    })
    .catch((error) => console.error("Error loading nav menu:", error));
}
// Load the specific monster data into the display area
function loadSCP(scp) {
  const displayDiv = document.getElementById("display");
  // Create new content for the selected monster, including a button
  const content = `
  <div class="row-js">
    <div class="column-1">
    <h2 class="item"><strong class="defualt">Item: </strong>${scp.item}</h2>
    <p class="${color[scp.index-1]}"><strong class="defualt">Object Class:</strong> ${scp.class}</p>
    <p class="defualt"><strong>Sumary:</strong> ${scp.sumary}</p>
    <button class="btn btn-outline-info" id="read-name-btn" style="width:40%;">Listen to Sumary</button>
    </div>
    <div class="colum-1">
    <img src="${scp.image}" alt="Image Of SCP" style="width:400px; height:300px; border-radius: 40px 0px 40px 0px; margin-left: 57px;"/>
    </div>
    </div>
    `;
  displayDiv.innerHTML = content;
  // Add event listener to the button to read the monster's name
  document.getElementById("read-name-btn").onclick = function () {
    readName(scp.sumary);
  };
}
// Function to read the monster's name out loud
function readName(sumary) {
  const speech = new SpeechSynthesisUtterance();
  speech.text = `Item Name: ${sumary}`;
  speech.voice = speechSynthesis.getVoices()[2];
  speechSynthesis.speak(speech);
}
// Initialize the app by loading the nav menu
window.onload = function () {
  loadNavMenu();
};
