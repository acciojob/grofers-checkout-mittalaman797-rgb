const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
	// Select all price elements
const priceElements = document.querySelectorAll(".prices");

// Calculate total sum
let total = 0;
priceElements.forEach(price => {
  total += parseFloat(price.textContent);
});

// Create a new row for total
const totalRow = document.createElement("tr");
const totalCell = document.createElement("td");

// Make total cell span across both columns
totalCell.colSpan = 2;
totalCell.textContent = "Total Price: " + total;

// Append cell to row, and row to table
totalRow.appendChild(totalCell);
document.getElementById("grocery-table").appendChild(totalRow);

  
};

getSumBtn.addEventListener("click", getSum);

