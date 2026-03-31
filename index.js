document.getElementById("signupForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    document.getElementById("result").innerHTML =
        "<h3>Submitted Data:</h3>" +
        "Name: " + name + "<br>" +
        "Email: " + email + "<br>" +
        "Password: " + password;
});


// question 2

function toggleReadMore(id, btn) {
    var moreText = document.getElementById(id);
    if (moreText.style.display === "inline") {
        moreText.style.display = "none";
        btn.innerText = "Read More";
    } else {
        moreText.style.display = "inline";
        btn.innerText = "Read Less";
    }
}

//question3
let selectedRow = null;
document.getElementById("studentForm").addEventListener("submit", function(e){
    e.preventDefault();

    let name = document.getElementById("name").value;
    let roll = document.getElementById("roll").value;
    let course = document.getElementById("course").value;

    let table = document.getElementById("studentTable").getElementsByTagName('tbody')[0];
    let newRow = table.insertRow();
    newRow.insertCell(0).innerText = name;
    newRow.insertCell(1).innerText = roll;
    newRow.insertCell(2).innerText = course;

    let actions = newRow.insertCell(3);
    actions.innerHTML = `
        <button onclick="editRow(this)">Edit</button>
        <button onclick="deleteRow(this)">Delete</button>
    `;
    document.getElementById("studentForm").reset();
});
// delet krna ka liya
function deleteRow(btn){
    let row = btn.parentElement.parentElement;
    row.remove();
}
function editRow(btn){
    selectedRow = btn.parentElement.parentElement;

    document.getElementById("editName").value = selectedRow.cells[0].innerText;
    document.getElementById("editRoll").value = selectedRow.cells[1].innerText;
    document.getElementById("editCourse").value = selectedRow.cells[2].innerText;
    document.getElementById("editForm").style.display = "block";
}
// Update ka liyaaa
function updateStudent(){
    selectedRow.cells[0].innerText = document.getElementById("editName").value;
    selectedRow.cells[1].innerText = document.getElementById("editRoll").value;
    selectedRow.cells[2].innerText = document.getElementById("editCourse").value;
    document.getElementById("editForm").style.display = "none";
}