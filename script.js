//1.-----------------------------Part 1: Refactoring Old Code-----------------------------------
let str = `ID,Name,Occupation,Age\n42,Bruce,Knight,41\n57,Bob,Fry Cook,19\n63,Blaine,Quiz Master,58\n98,Bill,Doctor’s Assistant,26`;
const rows = str.split("\n");

for (const row of rows) {
  const cells = row.split(",");
  const [cell1, cell2, cell3, cell4] = cells;
  console.log(cell1, cell2, cell3, cell4);
}
console.log();

//2.-----------------------------Part 2: Expanding functionality-------------------------------------------
//Create a two-dimensional array to store all data
const csvData = [];

for (const row of rows) {
  const cells = row.split(",");
  csvData.push(cells); //store each row into the parent array
}

console.log("Two-dimensional array:");
console.log(csvData);

const numColumns = csvData[0].length; //count columns from header's row elements
console.log(`Number of columns: ${numColumns}\n`);

console.log("Formatted output:");
for (let i = 0; i < csvData.length; i++) {
  console.log(`${csvData[i].join(", ")}`);
}

const cachedCSVData = csvData;
console.log();
//3.--------------------------------Part 3 Transforming Data-------------------------------------------
const headersRow = csvData[0]; //get the headers from the first row
const lowercaseHeaders = []; // keep track of number of columns

//convert headers into lowercase and add them to the lowercaseHeaders array
for (let i = 0; i < headersRow.length; i++) {
  lowercaseHeaders.push(headersRow[i].toLowerCase());
}
//console.log(lowercaseHeaders);

const dataObjects = []; // create empty array to store the final result

//skip the headers row and loop through all the data rows
for (let i = 1; i < csvData.length; i++) {
  const rowData = csvData[i]; // get the current row of data
  const rowObject = {}; //create empty object
  for (let j = 0; j < lowercaseHeaders.length; j++) {
    //loop through each column of rows
    const key = lowercaseHeaders[j]; // lowercase header as the key
    const value = rowData[j]; // get the data value for this column
    rowObject[key] = value; //create a property with the key as name and value as value
  }
  dataObjects.push(rowObject); // add the object into the array
}
console.log(dataObjects);
console.log();
//4. --------------------------------------Part 4: Sorting and Manipulating Data---------------------------------------
let modifiedData = dataObjects;
//console.log(modifiedData)

//1. Removing the last element from the sorted array
const removedElement = modifiedData.pop();
// console.log(`Removed element: `);
// console.log(removedElement);
// console.log(`Leftover element: `);
// console.log(modifiedData);

//2.Insert new object at index 1
const newObject1 = { id: "48", name: "Barry", occupation: "Runner", age: "25" };
modifiedData.splice(1, 0, newObject1);
// console.log(modifiedData);

//3. Add the new object at the end of the array
const newObject2 = { id: "7", name: "Bilbo", occupation: "None", age: "111" };
modifiedData.push(newObject2);
//console.log(modifiedData);

//4.calculate the average age
let totalAge = 0;
for (let i = 0; i < modifiedData.length; i++) {
  totalAge += parseInt(modifiedData[i].age); //convert the age from the array into number and adds them
}

const averageAge = totalAge / modifiedData.length;
console.log(`The average age is ${averageAge}.`);

//5.------------------------------------Part 5: Full Circle----------------------------------------------------------
const firstObject = modifiedData[0];
let headerRow = "";

for (const key in firstObject) {
  const capitalized = key.charAt(0).toUpperCase() + key.slice(1);//capitalize the first letter and combine it with rest of the word
  headerRow += capitalized + ","; //add an "," at the end of each word 
}

headerRow = headerRow.slice(0, -1);// remove the last comma of the row

let csv = headerRow;
for (const p of modifiedData) { // go through each object in the modifiedData
  csv += `\n${p.id},${p.name},${p.occupation},${p.age}`; //Adds a new row to the csv string for each object
}
console.log("\nFinal CSV:\n" + csv);
