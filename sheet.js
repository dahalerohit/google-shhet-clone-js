let container = document.getElementById('container');

let selectedcellset = new Set();
let copyData = null;
let cutData = null;

// ======================================
//  CREATE HEADING ROW (A–Z)
// ======================================

for (let i = 0; i <= 26; i++) {
    let cells = document.createElement('div');
    cells.className = "cells heading-cell";
    cells.innerText = i == 0 ? "" : String.fromCharCode(64 + i);



    container.append(cells);
}

// ======================================
//  CREATE ROWS + CELLS (contenteditable)
// ======================================

for (let row = 1; row <= 20; row++) {

    let rowheading = document.createElement('div');
    rowheading.className = "cells heading-cell";
    rowheading.innerText = row;
    container.append(rowheading);

    for (let col = 1; col <= 26; col++) {

        let cells = document.createElement('div');
        cells.className = "cells";
        cells.setAttribute("contenteditable", "true");

        cells.addEventListener("click", handleclick);

        container.append(cells);
    }
}


function handleclick(e) {
    let target = e.target;


    if (!e.ctrlKey && !e.metaKey) {
        for (let cell of selectedcellset) {
            cell.classList.remove("selectedCell");
        }
        selectedcellset.clear();
    }


    if (selectedcellset.has(target)) {
        target.classList.remove("selectedCell");
        selectedcellset.delete(target);
        return;
    }


    target.classList.add("selectedCell");
    selectedcellset.add(target);
}

// ======================================
//  COPY BUTTON CLICK
// ======================================

document.getElementById("copybtn").addEventListener("click", () => {
    if (selectedcellset.size === 0) {
        alert("Select a cell first");
        return;
    }

    let firstCell = [...selectedcellset][0];
    copyData = firstCell.innerText;

    navigator.clipboard.writeText(copyData);
    console.log("Copied:", copyData);
});

// ======================================
//  GLOBAL KEYBOARD SHORTCUTS
//  Ctrl + C / Ctrl + X / Ctrl + V
// ======================================

document.addEventListener("keydown", (e) => {

    // COPY (Ctrl + C)
    if (e.ctrlKey && e.key === "c") {
        e.preventDefault();
        handleCopy();
    }

    // CUT (Ctrl + X)
    if (e.ctrlKey && e.key === "x") {
        e.preventDefault();
        handleCut();
    }

    // PASTE (Ctrl + V)
    if (e.ctrlKey && e.key === "v") {
        e.preventDefault();
        handlePaste();
    }
});

// ======================================
//  COPY FUNCTION
// ======================================

function handleCopy() {
    if (selectedcellset.size === 0) return;

    let firstCell = [...selectedcellset][0];
    copyData = firstCell.innerText;

    navigator.clipboard.writeText(copyData);
    console.log("Copied:", copyData);
}

// ======================================
//  CUT BUTTON + CUT FUNCTION
// ======================================

document.getElementById('cutbtn').addEventListener('click', () => {
    handleCut();
});

function handleCut() {
    if (selectedcellset.size === 0) return;

    let firstCell = [...selectedcellset][0];
    cutData = firstCell.innerText;

    firstCell.innerText = "";  // clear text

    console.log("CUT:", cutData);
}

// ======================================
//  PASTE FUNCTION
// ======================================

function handlePaste() {
    if (selectedcellset.size === 0) return;

    let firstCell = [...selectedcellset][0];

    // If pasting CUT data (only once)
    if (cutData !== null) {
        firstCell.innerText = cutData;
        cutData = null;
        return;
    }

    // Pasting COPY data
    if (copyData !== null) {
        firstCell.innerText = copyData;
    }
}

document.getElementById('clipboardbtn').addEventListener('click', () => {
    clipCut();
});

document.getElementById('clipboardbtn').addEventListener('click', () => {
    clipCut();
});

function clipCut() {

    if (selectedcellset.size === 0) {
        alert('Please select a cell to copy.');
        return;
    }

    let firstCell = [...selectedcellset][0];
    let textToCopy = firstCell.innerText;

    navigator.clipboard.writeText(textToCopy)
        .then(() => alert('Copied: ' + textToCopy))
        .catch(err => console.error('Failed to copy!', err));
}

document.getElementById('fontSelector').addEventListener('change', function () {
    changefont(this.value);
});

function changefont(selectedfont) {

    if (selectedcellset.size === 0) {
        alert('Please select a cell first!');
        return;
    }

    for (let cell of selectedcellset) {
        cell.style.fontFamily = selectedfont;
    }
}


let fontSizeSelect = document.getElementById("fontSizeSelect");
for (let i = 1; i <= 20; i++) {
    let op = document.createElement("option");
    op.value = i;
    op.innerText = i;
    fontSizeSelect.appendChild(op);
}


fontSizeSelect.addEventListener("change", function () {

    if (selectedcellset.size === 0) {
        alert("Please select a cell first!");
        return;
    }

    for (let cell of selectedcellset) {
        cell.style.fontSize = this.value + "px";
    }
});

document.getElementById('boldbtn').addEventListener('click', function () {
    changebold()
});

function changebold() {
    if (selectedcellset.size === 0) {
        alert("please select a cell first");
        return;
    }

    for (let cell of selectedcellset) {
        if (cell.style.fontWeight === "bold") {
            cell.style.fontWeight = "normal";
        } else {

            cell.style.fontWeight = "bold";
        }
    }

}

document.getElementById('italicbtn').addEventListener('click', function () {
    changeitalic()
});

function changeitalic() {
    if (selectedcellset === 0) {
        alert("please select a cell first");
        return;
    }

    for (let cell of selectedcellset) {
        if (cell.style.fontStyle === "italic") {

            cell.style.fontStyle = "normal";
        } else {

            cell.style.fontStyle = "italic";
        }

    }

}

document.getElementById('underlinebtn').addEventListener('click', function () {
    underlinebtn()
});

function underlinebtn() {

    if (selectedcellset === 0) {

        alert("please select a cell first");
        return;
    }
    for (let cell of selectedcellset) {
        if (cell.style.textDecoration === "underline") {
            cell.style.textDecoration = "none";
        }
        else {

            cell.style.textDecoration = "underline";
        }

    }
}

document.getElementById('left-align').addEventListener('click', function () {
    leftalign()
});

function leftalign() {

    if (selectedcellset.size === 0) {
        alert("please select a cell first");
        return;
    }

    for (let cell of selectedcellset) {

        cell.style.textAlign = "left";
    }

}

document.getElementById('center-align').addEventListener('click', function () {
    centeralign()
});

function centeralign() {

    if (selectedcellset.size === 0) {

        alert("please select a cell first");
        return;
    }

    for (let cell of selectedcellset) {

        cell.style.textAlign = "center";
    }

}

document.getElementById('right-align').addEventListener('click', function () {
    rightalign()
});

function rightalign() {

    if (selectedcellset.size === 0) {
        alert("please select a cell first");
        return;
    }

    for (let cell of selectedcellset) {

        cell.style.textAlign = "right";
    }
}

document.getElementById("textColorBtn").addEventListener("click", () => {
    document.getElementById("colorPicker").click();
});

document.getElementById("colorPicker").addEventListener("input", function () {
    textcolor(this.value);
});

function textcolor(selectedColor) {
    if (selectedcellset.size == 0) {
        alert("please select a cell first");
        return;
    }

    for (let cell of selectedcellset) {
        cell.style.color = selectedColor;
    }
}


document.getElementById("bgColorBtn").addEventListener("click", () => {
    document.getElementById("bgColorPicker").click();
});

document.getElementById("bgColorPicker").addEventListener("input", function () {
    bgcolor(this.value);
});

function bgcolor(selectedColor) {
    if (selectedcellset.size == 0) {
        alert("please select a cell first");
        return;
    }

    for (let cell of selectedcellset) {
        cell.style.backgroundColor = selectedColor;
    }
}



document.getElementById("cloudSaveBtn").addEventListener("click", saveToCloud);

function saveToCloud() {
    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");
    let data = [];

    allCells.forEach((cell, index) => {
        data.push({
            index: index,
            text: cell.innerText,
            style: cell.getAttribute("style") || ""
        });
    });

    localStorage.setItem("sheetData", JSON.stringify(data));

    alert("Saved to Cloud (LocalStorage)!");
}

document.getElementById("downloadBtn").addEventListener("click", () => {
    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    let data = [];

    allCells.forEach((cell, index) => {
        data.push({
            index: index,
            text: cell.innerText,
            style: cell.getAttribute("style") || ""
        });
    });

    let jsonData = JSON.stringify(data, null, 2);

    let blob = new Blob([jsonData], { type: "application/json" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "SpreadsheetData.json";
    a.click();

    URL.revokeObjectURL(url);
});


// SORT BUTTON
document.getElementById("sortBtn").addEventListener("click", sortSelectedColumn);

function sortSelectedColumn() {

    if (selectedcellset.size === 0) {
        alert("Please select a cell in the column you want to sort.");
        return;
    }

    // Selected cell
    let firstCell = [...selectedcellset][0];

    // Get all spreadsheet cells
    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    // Find index of selected cell
    let index = Array.from(allCells).indexOf(firstCell);

    // Column index (0–25)
    let colIndex = index % 26;

    let columnCells = [];

    // Collect cells from the same column
    for (let i = colIndex; i < allCells.length; i += 26) {
        columnCells.push(allCells[i]);
    }

    // Extract values
    let values = columnCells.map(cell => cell.innerText);

    // Sort values
    values.sort((a, b) => {

        let numA = parseFloat(a);
        let numB = parseFloat(b);

        // If numbers
        if (!isNaN(numA) && !isNaN(numB)) {
            return numA - numB;
        }

        // If text
        return a.localeCompare(b);

    });

    // Put sorted values back
    columnCells.forEach((cell, i) => {
        cell.innerText = values[i];
    });

}

document.getElementById("sortZ-ABtn").addEventListener("click", sortreverseSelectedColumn);

function sortreverseSelectedColumn() {

    if (selectedcellset.size === 0) {
        alert("Please select a cell in the column you want to sort.");
        return;
    }

    // Selected cell
    let firstCell = [...selectedcellset][0];

    // Get all spreadsheet cells
    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    // Find index of selected cell
    let index = Array.from(allCells).indexOf(firstCell);

    // Column index (0–25)
    let colIndex = index % 26;

    let columnCells = [];

    // Collect cells from the same column
    for (let i = colIndex; i < allCells.length; i += 26) {
        columnCells.push(allCells[i]);
    }

    // Extract values
    let values = columnCells.map(cell => cell.innerText);

    // Sort values
    values.sort((a, b) => {

        let numa = parseFloat(a);
        let numb = parseFloat(b);

        // If numbers
        if (!isNaN(numa) && !isNaN(numb)) {
            return numb - numa;
        }

        // If text
        return b.localeCompare(a);

    });

    // Put sorted values back
    columnCells.forEach((cell, i) => {
        cell.innerText = values[i];
    });
}



// ======================================
// FILTER FEATURE START
// ======================================

document.getElementById("filterBtn").addEventListener("click", filterColumn);

function filterColumn() {

    if (selectedcellset.size === 0) {
        alert("Please select a cell in the column to filter.");
        return;
    }

    let searchValue = prompt("Enter value to filter:");
    if (!searchValue) return;

    let firstCell = [...selectedcellset][0];

    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    let index = Array.from(allCells).indexOf(firstCell);

    let colIndex = index % 26;

    // Loop through rows
    for (let rowStart = 0; rowStart < allCells.length; rowStart += 26) {

        let cell = allCells[rowStart + colIndex];

        if (cell.innerText.toLowerCase().includes(searchValue.toLowerCase())) {

            // SHOW ROW
            for (let i = 0; i < 26; i++) {
                allCells[rowStart].style.display = "searchValue";
            }

        } else {

            // HIDE ROW
            for (let i = 0; i < 26; i++) {
                allCells[rowStart + i].style.display = "none";
            }
        }
    }
}


// RESET FILTER
document.getElementById("filterBtn").addEventListener("dblclick", resetFilter);

function resetFilter() {

    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    for (let cell of allCells) {
        cell.style.display = "";
    }
}

document.getElementById("search-txt").addEventListener("input", searchinput);


function searchinput(e) {


    let search = e.target.value.toLowerCase();

    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    allCells.forEach(cell => {
        cell.classList.remove("search-highlight");
    });

    if (search === "") {
        return;
    }

    allCells.forEach(cell => {

        let callText = cell.innerText.toLowerCase();

        if (search !== "" && callText.includes(search)) {
            cell.classList.add("search-highlight");
        }
        else {
            cell.classList.remove("search-highlight");
        }
    });


}

// ======================================
//  FORMULA IMPLEMENTATION
// ======================================

// Helper function to calculate basic math and advanced functions
function evaluateFormula(input) {
    let formula = input.toUpperCase();

    try {
        // Handle SUM: =SUM(10,20,30)
        if (formula.startsWith("=SUM(")) {
            let numbers = formula.match(/\d+/g); // Finds all numbers
            return numbers ? numbers.reduce((a, b) => parseFloat(a) + parseFloat(b), 0) : 0;
        }

        // Handle AVG: =AVG(10,20,30)
        if (formula.startsWith("=AVG(")) {
            let numbers = formula.match(/\d+/g);
            return numbers ? (numbers.reduce((a, b) => parseFloat(a) + parseFloat(b), 0) / numbers.length) : 0;
        }

        // Handle Basic Math: =10+20 or =50/2
        if (formula.startsWith("=")) {
            let mathExpression = formula.substring(1);
            // Use Function constructor instead of eval for better security
            return new Function('return ' + mathExpression)();
        }
    } catch (error) {
        return "Error";
    }
    return input;
}

// Attach listeners to all cells to check for formulas when user finishes typing
function attachFormulaListeners() {
    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    allCells.forEach(cell => {
        // Remove existing listeners first to avoid duplicates if called twice
        cell.removeEventListener("blur", handleBlur);
        cell.removeEventListener("focus", handleFocus);

        cell.addEventListener("blur", handleBlur);
        cell.addEventListener("focus", handleFocus);
    });
}

function handleBlur(e) {
    let cell = e.target;
    let value = cell.innerText.trim();

    if (value.startsWith("=")) {
        // 1. Save the original formula string
        cell.setAttribute("data-formula", value);
        // 2. Calculate and display the result
        cell.innerText = evaluateFormula(value);
    } else {
        // If user typed a regular number/text, remove the old formula
        cell.removeAttribute("data-formula");
    }
}

function handleFocus(e) {
    let cell = e.target;
    let formula = cell.getAttribute("data-formula");

    // If this cell has a formula, show it so the user can edit it
    if (formula) {
        cell.innerText = formula;
    }
}

// Initialize
attachFormulaListeners();



// ======================================
// MULTIPLE SHEETS FEATURE
// ======================================

let sheets = [];
let currentSheetIndex = 0;

// Create first sheet
if (localStorage.getItem("multiSheetData")) {
    sheets = JSON.parse(localStorage.getItem("multiSheetData"));
} else {
    sheets.push(createBlankSheet());
}

// Create blank sheet data
function createBlankSheet() {

    let data = [];

    for (let i = 0; i < 520; i++) {
        data.push({
            text: "",
            style: "",
            formula: ""
        });
    }

    return data;
}

// ======================================
// CREATE SHEET TABS UI
// ======================================

let sheetContainer = document.createElement("div");
sheetContainer.id = "sheet-container";
sheetContainer.style.display = "flex";
sheetContainer.style.gap = "10px";
sheetContainer.style.padding = "10px";
sheetContainer.style.background = "#ddd";

document.body.append(sheetContainer);

function renderSheetTabs() {

    sheetContainer.innerHTML = "";

    sheets.forEach((sheet, index) => {

        let btn = document.createElement("button");

        btn.innerText = `Sheet ${index + 1}`;

        btn.style.padding = "5px 10px";

        if (index === currentSheetIndex) {
            btn.style.background = "green";
            btn.style.color = "white";
        }

        btn.addEventListener("click", () => {
            saveCurrentSheetData();
            currentSheetIndex = index;
            loadSheet(index);
            renderSheetTabs();
        });

        sheetContainer.append(btn);
    });

    // ADD NEW SHEET BUTTON
    let addBtn = document.createElement("button");
    addBtn.innerText = "+";

    addBtn.addEventListener("click", () => {

        saveCurrentSheetData();

        sheets.push(createBlankSheet());

        currentSheetIndex = sheets.length - 1;

        loadSheet(currentSheetIndex);

        renderSheetTabs();

        saveAllSheets();
    });

    sheetContainer.append(addBtn);
}

renderSheetTabs();



function renderSheetTabs() {

    sheetContainer.innerHTML = "";

    sheets.forEach((sheet, index) => {

        let sheetTab = document.createElement("div");

        sheetTab.style.display = "flex";
        sheetTab.style.alignItems = "center";
        sheetTab.style.gap = "5px";

        // SHEET BUTTON
        let btn = document.createElement("button");

        btn.innerText = `Sheet ${index + 1}`;

        btn.style.padding = "5px 10px";

        if (index === currentSheetIndex) {
            btn.style.background = "green";
            btn.style.color = "white";
        }

        btn.addEventListener("click", () => {

            saveCurrentSheetData();

            currentSheetIndex = index;

            loadSheet(index);

            renderSheetTabs();
        });

        // REMOVE BUTTON
        let removeBtn = document.createElement("button");

        removeBtn.innerText = "X";

        removeBtn.style.background = "red";
        removeBtn.style.color = "white";
        removeBtn.style.border = "none";
        removeBtn.style.cursor = "pointer";
        removeBtn.style.padding = "5px";

        removeBtn.addEventListener("click", () => {

            // Prevent deleting last sheet
            if (sheets.length === 1) {
                alert("At least one sheet required");
                return;
            }

            // Remove selected sheet
            sheets.splice(index, 1);

            // Fix current index
            if (currentSheetIndex >= sheets.length) {
                currentSheetIndex = sheets.length - 1;
            }

            loadSheet(currentSheetIndex);

            renderSheetTabs();

            saveAllSheets();
        });

        sheetTab.append(btn);
        sheetTab.append(removeBtn);

        sheetContainer.append(sheetTab);
    });

    // ADD NEW SHEET BUTTON
    let addBtn = document.createElement("button");

    addBtn.innerText = "+";

    addBtn.style.padding = "5px 10px";

    addBtn.addEventListener("click", () => {

        saveCurrentSheetData();

        sheets.push(createBlankSheet());

        currentSheetIndex = sheets.length - 1;

        loadSheet(currentSheetIndex);

        renderSheetTabs();

        saveAllSheets();
    });

    sheetContainer.append(addBtn);
}

// ======================================
// SAVE CURRENT SHEET
// ======================================

function saveCurrentSheetData() {

    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    let data = [];

    allCells.forEach((cell) => {

        data.push({
            text: cell.innerText,
            style: cell.getAttribute("style") || "",
            formula: cell.getAttribute("data-formula") || ""
        });

    });

    sheets[currentSheetIndex] = data;

    saveAllSheets();
}

// ======================================
// LOAD SHEET
// ======================================

function loadSheet(sheetIndex) {

    let allCells = document.querySelectorAll("#container .cells:not(.heading-cell)");

    let sheetData = sheets[sheetIndex];

    allCells.forEach((cell, index) => {

        cell.innerText = sheetData[index].text;

        cell.setAttribute("style", sheetData[index].style);

        if (sheetData[index].formula) {
            cell.setAttribute("data-formula", sheetData[index].formula);
        } else {
            cell.removeAttribute("data-formula");
        }

    });
}

// ======================================
// SAVE ALL SHEETS
// ======================================

function saveAllSheets() {
    localStorage.setItem("multiSheetData", JSON.stringify(sheets));
}

// INITIAL LOAD
loadSheet(currentSheetIndex);

// ======================================
// UPDATED FORMULA IMPLEMENTATION
// ======================================

function evaluateFormula(input) {

    let formula = input.toUpperCase();

    try {

        // SUM
        if (formula.startsWith("=SUM(")) {

            let numbers = formula.match(/-?\d+(\.\d+)?/g);

            return numbers
                ? numbers.reduce((a, b) => Number(a) + Number(b), 0)
                : 0;
        }

        // AVG
        if (formula.startsWith("=AVG(")) {

            let numbers = formula.match(/-?\d+(\.\d+)?/g);

            return numbers
                ? numbers.reduce((a, b) => Number(a) + Number(b), 0) / numbers.length
                : 0;
        }

        // MIN
        if (formula.startsWith("=MIN(")) {

            let numbers = formula.match(/-?\d+(\.\d+)?/g);

            return Math.min(...numbers.map(Number));
        }

        // MAX
        if (formula.startsWith("=MAX(")) {

            let numbers = formula.match(/-?\d+(\.\d+)?/g);

            return Math.max(...numbers.map(Number));
        }

        // COUNT
        if (formula.startsWith("=COUNT(")) {

            let numbers = formula.match(/-?\d+(\.\d+)?/g);

            return numbers ? numbers.length : 0;
        }

        // BASIC MATH
        if (formula.startsWith("=")) {

            let expression = formula.substring(1);

            return new Function("return " + expression)();
        }

    } catch (err) {

        return "ERROR";
    }

    return input;
}

// ======================================
// BETTER FORMULA EVENTS
// ======================================

function handleBlur(e) {

    let cell = e.target;

    let value = cell.innerText.trim();

    if (value.startsWith("=")) {

        cell.setAttribute("data-formula", value);

        let result = evaluateFormula(value);

        cell.innerText = result;

    } else {

        cell.removeAttribute("data-formula");
    }

    saveCurrentSheetData();
}

function handleFocus(e) {

    let cell = e.target;

    let formula = cell.getAttribute("data-formula");

    if (formula) {

        cell.innerText = formula;
    }
}






