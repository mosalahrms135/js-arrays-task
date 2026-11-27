//  Task : setion 23
// ======================================================================
// 1 - shoping list.
function shoping() {
  let shoppingList = ["Milk", "Bread", "Eggs"];
  shoppingList.push("Cheese");
  shoppingList.unshift("Water");
  const shoppingListAfterAddtion = [...shoppingList];
  const removeStart = shoppingList.shift();
  const removeEnd = shoppingList.pop();
  return { shoppingListAfterAddtion, removeStart, removeEnd, shoppingList };
}
console.log(`After Adding : ${shoping().shoppingListAfterAddtion}
Item count : ${shoping().shoppingListAfterAddtion.length}
Removed : ${shoping().removeStart}
Removed : ${shoping().removeEnd}
Final list: ${shoping().shoppingList}
Items count: ${shoping().shoppingList.length}`);
// ========================================================================
//  2 - Search
let drinks = ["Water", "Juice", "Cola", "Tea"];
function findItem(arryList, element) {
  if (arryList.includes(element)) {
    return ` ${element} found at index ${arryList.indexOf(element)}`;
  } else {
    return `${element} not found`;
  }
}
console.log(findItem(drinks, "Coffe"));
// =========================================================================
//  3 - Grades Report
let grades = [85, 42, 90, 67, 30, 78, 55];
function gradesReport(grades) {
  let sum = 0;
  let highest = grades[0];
  let lowest = grades[0];
  let passed = 0;
  let failed = 0;
  for (let i = 0; i < grades.length; i++) {
    sum += grades[i];
    if (grades[i] > highest) highest = grades[i];
    if (grades[i] < lowest) lowest = grades[i];
    if (grades[i] >= 50) passed += 1;
    else failed += 1;
  }
  let average = sum / grades.length;
  return { sum, average, highest, lowest, passed, failed };
}
console.log(`sum : ${gradesReport(grades).sum}
Average: ${gradesReport(grades).average.toFixed(2)}
Highest: ${gradesReport(grades).highest}
Lowest:  ${gradesReport(grades).lowest}
Passed:  ${gradesReport(grades).passed}
Failed:  ${gradesReport(grades).failed}`);
// ==========================================================================
//  4 - Reverse
let numbers = [1, 2, 3, 4, 5];
function reverseArray(arr) {
  let reverseNumber = [];
  for (let i = arr.length - 1; i >= 0; i--) {
    reverseNumber.push(arr[i]);
  }
  return reverseNumber;
}
console.log(`My reverse: : ${reverseArray(numbers)}
Original after my function: ${numbers}
Original reverse(): ${numbers.reverse()}
Original after reverse(): ${numbers}`);
// ==========================================================================
//  5 - Remove Duplicates
let numbersDuplicate = [1, 2, 2, 3, 4, 4, 4, 5, 1];
function removeDuplicates(arr) {
  let cleanNumber = [];
  for (let i = 0; i < arr.length; i++) {
    if (cleanNumber.includes(arr[i])) {
      continue;
    } else {
      cleanNumber.push(arr[i]);
    }
  }
  let elementRemoved = arr.length - cleanNumber.length;
  return { cleanNumber, elementRemoved };
}
console.log(`Unique: ${removeDuplicates(numbersDuplicate).cleanNumber}
Removed: ${removeDuplicates(numbersDuplicate).elementRemoved} items`);
// ===========================================================================
