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
//  6 - Playlist
let playlist = ["Song A", "Song B", "Song C", "Song D", "Song E"];
let newSongs = ["Song Y", "Song Z"];
const topThree = playlist.slice(0, 3);
playlist.splice(playlist.indexOf("Song C"), 1);
playlist.splice(1, 0, "Song X");
let finalList = playlist.concat(newSongs);
console.log(`Top three: ${topThree.join(" | ")}\nFinal playlist:${finalList.join(" | ")}
Songs count: ${finalList.length}`);
// ===========================================================================
//  7 - Sort Names
let students = ["Omar", "Ahmed", "Sara", "Mona", "Karim"];
function sortNames(arr) {
  let studentsCopy = students.slice(0);
  let modifiedLetters = studentsCopy.join(",").toUpperCase().split(",");
  let arrangeStudents = modifiedLetters.sort();
  let arrangeStudentsCopy = arrangeStudents.slice(0);
  let arrangeStudentsTwoCopy = arrangeStudents.slice(0);
  let reverseArrangeStudents = arrangeStudentsCopy.reverse();
  let firstStudent = arrangeStudentsTwoCopy.shift();
  let lastStudent = arrangeStudentsTwoCopy.pop();
  let countStudents = 0;
  for (let i = 0; i < students.length; i++) {
    if (students[i].length > 4) countStudents += 1;
  }
  return [
    studentsCopy,
    arrangeStudents,
    reverseArrangeStudents,
    firstStudent,
    lastStudent,
    countStudents,
  ];
}
console.log(`A to Z: ${sortNames()[1]}
Z to A: ${sortNames()[2]}
Original: ${sortNames()[0]}
First: ${sortNames()[3]} | Last: ${sortNames()[4]}
Names longer than 4 letters: ${sortNames()[5]}`);
// ==========================================================================
//  8 - Sentence Tools
sentenceInfo("I love learning JavaScript");
let sentence = "I love learning JavaScript";
function sentenceInfo(sentence) {
  let convertToArray = sentence.split(" ");
  let numOfSentence = convertToArray.length;
  let firstWord = convertToArray[0];
  let lastWord = convertToArray[convertToArray.length - 1];
  let highestWord = convertToArray[0];
  for (let i = 0; i < convertToArray.length; i++) {
    if (convertToArray[i].length > highestWord.length)
      highestWord = convertToArray[i];
  }
  let reverseSentence = convertToArray.reverse().join(" ");
  return { numOfSentence, firstWord, lastWord, highestWord, reverseSentence };
}

console.log(`Words: ${sentenceInfo(sentence).numOfSentence}
First: ${sentenceInfo(sentence).firstWord} | Last: ${sentenceInfo(sentence).lastWord}
Longest word: ${sentenceInfo(sentence).highestWord}
Reversed: ${sentenceInfo(sentence).reverseSentence}`);
// ==========================================================================
//  9 - Palindrome Checker
function isPalindrome(word) {
  let modifiedWord = word.toUpperCase().split("");
  let modifiedWordCopy = modifiedWord.slice(0);
  let reverseWord = modifiedWordCopy.reverse();
  if (modifiedWord.join("") === reverseWord.join("")) return true;
  else {
    return false;
  }
}
console.log(`${isPalindrome("level")}
${isPalindrome("Racecar")}
${isPalindrome("hello")}`);
// ==========================================================================
//  10 - Two Classes
let classA = ["Ali", "Mona", "Omar", "Sara"];
let classB = ["Sara", "Hassan", "Ali", "Nour"];
function commonStudents(a, b) {
  let classC = [];
  for (let i = 0; i < a.length; i++) {
    if (b.includes(a[i])) {
      classC.push(a[i]);
    }
  }
  return classC;
}
function onlyIn(a, b) {
  let classC = [];
  for (let i = 0; i < a.length; i++) {
    if (b.includes(a[i])) {
      continue;
    } else {
      classC.push(a[i]);
    }
  }
  return classC;
}
function allStudents(a, b) {
  let classC = a.concat(b);
  let removeRepeat = removeDuplicates(classC).cleanNumber;
  return removeRepeat;
}
console.log(`Common (${commonStudents(classA, classB).length}): ${commonStudents(classA, classB)}
Only in A (${onlyIn(classA, classB).length}): ${onlyIn(classA, classB)}
Only in B (${onlyIn(classA, classB).length}): ${onlyIn(classB, classA)}
All students (${allStudents(classA, classB).length}): ${allStudents(classA, classB)}`);
// =========================================================================
//  Mini Project: To-Do List
let tasks = [];
let doneTasks = [];
// ------------------addTask--------------------------------------------
//  1 - Task P1
function addTask(task) {
  let cleanData = task.trim();
  if (cleanData === " " || cleanData === "") {
    return `Task can't be empty`;
  } else if (tasks.includes(task)) {
    return `Task already exists`;
  } else {
    tasks.push(task);
    return `Added: ${task}`;
  }
}
// ------------------removeTask------------------------------------------
//  2 - Task P2
function removeTask(index) {
  if (tasks.includes(tasks[index - 1])) {
    let removedTask = tasks.splice(tasks[tasks - 1])[0];
    return `Removed: ${removedTask}`;
  } else {
    return "Invalid task number";
  }
}
// --------------------completeTask--------------------------------------
//  3 - Task P3
function completeTask(index) {
  if (index >= 1 && index <= tasks.length) {
    doneTasks.push(tasks[index - 1]);
    let removedTask = tasks.splice(index - 1, 1)[0];
    return `Completed: ${removedTask}`;
  } else {
    return "Invalid task number";
  }
}
// ----------------------showTasks---------------------------------------
//  4 - Task P4
function showTasks() {
  let list = "";
  let listDone = "";
  for (let i = 0; i < tasks.length; i++) {
    list += i + 1 + ". " + tasks[i] + "\n";
  }
  for (let i = 0; i < doneTasks.length; i++) {
    listDone += i + 1 + ". " + doneTasks[i] + "\n";
  }
  return `--- To Do (${tasks.length}) ---\n${list}
  --- Done (${doneTasks.length}) ---\n${listDone}`;
}
// ---------------------clearDone---------------------------------------
//  5 - Task p5
function clearDone() {
  let removedTasksDone = doneTasks.splice(0, doneTasks.length);
  return `Cleared ${removedTasksDone.length} done tasks`;
}
// =====================================================================
console.log(`
${addTask("Buy milk")}
${addTask("Study JS")}
${addTask("Go to gym")}
${addTask("Study JS")} 
${addTask(" ")}
${completeTask(1)}
${removeTask(10)}
${showTasks()}
${clearDone()}
${showTasks()}`);
// ============================ finished ==============================
