// Load saved data when page opens
window.onload = function () {
    displaySavedResults();
};

function calculateResult() {
    let name = document.getElementById("name").value;
    let sub1 = Number(document.getElementById("sub1").value);
    let sub2 = Number(document.getElementById("sub2").value);
    let sub3 = Number(document.getElementById("sub3").value);
    let sub4 = Number(document.getElementById("sub4").value);
    let sub5 = Number(document.getElementById("sub5").value);
    let sub6 = Number(document.getElementById("sub6").value);
    

    let total = sub1 + sub2 + sub3 + sub4 +sub5 + sub6;
    let average = total / 6;

    let grade;
    if (average >= 90) grade = "A+";
    else if (average >= 75) grade = "A";
    else if (average >= 50) grade = "B";
    else grade = "Fail";

    let resultText = `Name: ${name}, Total: ${total}, Avg: ${average.toFixed(2)}, Grade: ${grade}`;

    // Show current result
    document.getElementById("result").innerHTML = resultText;

    // Save to Local Storage
    let results = JSON.parse(localStorage.getItem("students")) || [];
    results.push(resultText);
    localStorage.setItem("students", JSON.stringify(results));

    // Refresh list
    displaySavedResults();
}

// Display saved results
function displaySavedResults() {
    let list = document.getElementById("savedList");
    list.innerHTML = "";

    let results = JSON.parse(localStorage.getItem("students")) || [];

    results.forEach(function(item) {
        let li = document.createElement("li");
        li.textContent = item;
        list.appendChild(li);
    });
}