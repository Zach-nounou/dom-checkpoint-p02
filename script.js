document.addEventListener('DOMContentLoaded', function () {
  //select the elements btn and box
  const colorBtn = document.getElementById("change-color-btn");
  const ColorBox = document.getElementById("color-box");
  var currentColor = null;
  //get a random color from getRandomColor function 

  function getRandomColor() {
    let color = ('#' + Math.floor(Math.random() * 16777215).toString(16));
    return color;
  }
  

  // Select the grid container

  const grid = document.querySelector('.grid');

  // Convert NodeList to array so we can index easily
  const cells = Array.from(grid.children);

  // Function to color a specific cell by its index (1-based)
  function colorCell(index, color) {
    if (index < 1 || index > cells.length) return;
    cells[index - 1].style.background = color;
  }

  // // Example: color the 5th cell
  // const indexs =[5,22,39,56,73,74,75,76,59,36,37,53,70,69,71,137+7,137+8,137+9,137+9-17,
  //   137+9-17-17,137+9-17-17-17,137+9-17-17-17-17,137+9-17-17-17-17+1,137+9-17-17-17-17+2,
  //   137+9-17-17-17-17+3,137+9-17-17-17-17+4,137+9-17-17-17-17+5,137+9-17-17-17-17+5-17
  //   ,137+9-17-17-17-17+5-17-17,137+9-17-17-17-17+5-17-17-1,137+9-17-17-17-17+5-17-17-2,137+9-17-17-17-17+5-17-17-3,137+9-17-17-17-17+5-17-17-4,
  //   137+9-17-17-17-17+5-17-17-4-17,137+9-17-17-17-17+5-17-17-4-17-17,137+9-17-17-17-17+5-17-17-4-17-17+1,
  //   137+9-17-17-17-17+5-17-17-4-17-17+2, 137+9-17-17-17-17+7, 137+9-17-17-17-17+7-17-17,
  //    137+9-17-17-17-17+7+17,137+9-17-17-17-17+7+17*2,137+9-17-17-17-17+7+17*3,137+9-17-17-17-17+7+17*4,137+9-17-17-17-17+7+17*4-1, 137+9-17-17-17-17+7+17*4-2,
  //    108,110
  // ]
  const indexs = [
    5, 11, 12, 13, 22, 28, 36, 37, 39, 45, 46, 47, 48, 49,
    51, 53, 56, 59, 66, 69, 70, 71, 73, 74, 75, 76, 78, 79,
    80, 81, 82, 83, 85, 95, 102, 108, 110, 112, 119, 129,
    136, 144, 145, 146, 151, 152, 153
  ];


  //give the value of the random color into color box container while clicking on the change color button 
  colorBtn.addEventListener("click", () => {
    currentColor = getRandomColor();        // save it
    ColorBox.style.backgroundColor = currentColor;
    console.log(currentColor);
    for (let i = 0; i < indexs.length; i++) {
      colorCell(indexs[i], currentColor);
    }

  });
});