"use strict";

/*
   New Perspectives on HTML5, CSS3, and JavaScript 6th Edition
   Tutorial 11
   Tutorial Case

   Author: JAAFAR
   Date: 04/09/2026  

   Global Variables
   ================
   
   puzzleCells
      References the TD cells within the Hanjie table grid.
   
   cellBackground
      Stores the current background color of the puzzle
      cells during the mouseover event.
      
      
   Function List
   =============

   init()
      Run when the web page is loaded; displays puzzle 1
      and loads the event handlers for the web page buttons.
      
   setupPuzzle()
      Sets up a new puzzle, adding the event handlers for
      every puzzle cell.      

   swapPuzzle(e)
      Swaps one puzzle for another based on the button being clicked
      by the user. Confirms the change before swapping in the
      new puzzle.

   setBackground(e)
      Sets the background color of the puzzle cells during the mousedown
      event

   extendBackground(e)
      Extends the background color of the original puzzle cell during
      the mouseenter event.
      
   endBackground()
      Ends the action of extending the cell backgrounds in response to the
      mouseup event.

   drawPuzzle(hint, rating, puzzle)
      Returns a text string of the HTML code to
      display a hanjie Web table based on the contents of
      multi-dimensional array, puzzle.
	
*/
window.onload = init;

var puzzleCells;
var cellBackground;

function init() {
    document.getElementById("puzzleTitle").innerHTML = "Puzzle 1";

    document.getElementById("puzzle").innerHTML =
        drawPuzzle(puzzle1Hint, puzzle1Rating, puzzle1);

    var puzzleButtons = document.getElementsByClassName("puzzles");
    for (var i = 0; i < puzzleButtons.length; i++) {
        puzzleButtons[i].onclick = swapPuzzle;
    }

    setupPuzzle();

    document.addEventListener("mouseup", endBackground);

    document.getElementById("solve").addEventListener("click", function () {
        for (var i = 0; i < puzzleCells.length; i++) {
            puzzleCells[i].style.backgroundColor = "";
        }
    });
}

function swapPuzzle(e) {
    if (!confirm("You will lose all of your work on the puzzle! Continue?")) {
        return;
    }

    var puzzleID = e.target.id;
    var puzzleTitle = e.target.value;

    document.getElementById("puzzleTitle").innerHTML = puzzleTitle;

    switch (puzzleID) {
        case "puzzle1":
            document.getElementById("puzzle").innerHTML =
                drawPuzzle(puzzle1Hint, puzzle1Rating, puzzle1);
            break;

        case "puzzle2":
            document.getElementById("puzzle").innerHTML =
                drawPuzzle(puzzle2Hint, puzzle2Rating, puzzle2);
            break;

        case "puzzle3":
            document.getElementById("puzzle").innerHTML =
                drawPuzzle(puzzle3Hint, puzzle3Rating, puzzle3);
            break;
    }

    setupPuzzle();
}

function setupPuzzle() {
    puzzleCells = document.querySelectorAll("table#hanjieGrid td");

    var filled = document.querySelectorAll("table#hanjieGrid td.filled");
    var empty = document.querySelectorAll("table#hanjieGrid td.empty");

    for (var i = 0; i < puzzleCells.length; i++) {
        puzzleCells[i].style.backgroundColor = "rgb(233, 207, 29)";
        puzzleCells[i].onmousedown = setBackground;
        puzzleCells[i].style.cursor = "url(jpf_pencil.png), pointer";
        puzzleCells[i].addEventListener("mouseenter", extendBackground);
    }

    document.getElementById("hanjieGrid").addEventListener("mouseup", function () {
        var solved = true;

        for (var i = 0; i < puzzleCells.length; i++) {
            if (
                (puzzleCells[i].classList.contains("filled") &&
                    puzzleCells[i].style.backgroundColor !== "rgb(101, 101, 101)") ||
                (puzzleCells[i].classList.contains("empty") &&
                    puzzleCells[i].style.backgroundColor === "rgb(101, 101, 101)")
            ) {
                solved = false;
                break;
            }
        }

        if (solved) alert("You Solved the Puzzle!");
    });

    document.getElementById("peek").onclick = function () {
        for (var i = 0; i < filled.length; i++) {
            if (filled[i].style.backgroundColor === "rgb(255, 255, 255)") {
                filled[i].style.backgroundColor = "rgb(255, 211, 211)";
            }
        }

        for (var j = 0; j < empty.length; j++) {
            if (empty[j].style.backgroundColor === "rgb(101, 101, 101)") {
                empty[j].style.backgroundColor = "rgb(255, 101, 101)";
            }
        }

        setTimeout(function () {
            for (var k = 0; k < puzzleCells.length; k++) {
                if (puzzleCells[k].style.backgroundColor === "rgb(255, 211, 211)") {
                    puzzleCells[k].style.backgroundColor = "rgb(255, 255, 255)";
                }
                if (puzzleCells[k].style.backgroundColor === "rgb(255, 101, 101)") {
                    puzzleCells[k].style.backgroundColor = "rgb(101, 101, 101)";
                }
            }
        }, 500);
    };
}

function setBackground(e) {
    var cursorType;

    if (e.shiftKey) {
        cellBackground = "rgb(233, 207, 29)";
        cursorType = "url(jpf_eraser.png), pointer";
    } else if (e.altKey) {
        cellBackground = "rgb(255, 255, 255)";
        cursorType = "url(jpf_cross.png), crosshair";
    } else {
        cellBackground = "rgb(101, 101, 101)";
        cursorType = "url(jpf_pencil.png), pointer";
    }

    e.target.style.backgroundColor = cellBackground;
    e.target.style.cursor = cursorType;
}

function extendBackground(e) {
    e.target.style.backgroundColor = cellBackground;
}

function endBackground() {
    for (var i = 0; i < puzzleCells.length; i++) {
        puzzleCells[i].removeEventListener("mouseenter", extendBackground);
        puzzleCells[i].style.cursor = "url(jpf_pencil.png), pointer";
    }
}


function drawPuzzle(hint, rating, puzzle) {
    var htmlString = "";

    var totalRows = puzzle.length;
    var totalCols = puzzle[0].length;

    var rowCount = [];
    var spaceCount;

    for (var i = 0; i < totalRows; i++) {
        rowCount[i] = "";
        spaceCount = 0;

        for (var j = 0; j < totalCols; j++) {
            if (puzzle[i][j] === "#") {
                spaceCount++;
                if (j === totalCols - 1) {
                    rowCount[i] += spaceCount + "&nbsp;&nbsp;";
                }
            } else {
                if (spaceCount > 0) {
                    rowCount[i] += spaceCount + "&nbsp;&nbsp;";
                    spaceCount = 0;
                }
            }
        }
    }

    var colCount = [];

    for (var j = 0; j < totalCols; j++) {
        colCount[j] = "";
        spaceCount = 0;

        for (var i = 0; i < totalRows; i++) {
            if (puzzle[i][j] === "#") {
                spaceCount++;
                if (i === totalRows - 1) {
                    colCount[j] += spaceCount + "<br />";
                }
            } else {
                if (spaceCount > 0) {
                    colCount[j] += spaceCount + "<br />";
                    spaceCount = 0;
                }
            }
        }
    }

    htmlString = "<table id='hanjieGrid'>";
    htmlString += "<caption>" + hint + " (" + rating + ")</caption>";
    htmlString += "<tr><th></th>";

    for (var j = 0; j < totalCols; j++) {
        htmlString += "<th class='cols'>" + colCount[j] + "</th>";
    }

    htmlString += "</tr>";

    for (var i = 0; i < totalRows; i++) {
        htmlString += "<tr><th class='rows'>&nbsp;" + rowCount[i] + "</th>";

        for (var j = 0; j < totalCols; j++) {
            if (puzzle[i][j] === "#") {
                htmlString += "<td class='filled'></td>";
            } else {
                htmlString += "<td class='empty'></td>";
            }
        }

        htmlString += "</tr>";
    }

    htmlString += "</table>";

    return htmlString;
}