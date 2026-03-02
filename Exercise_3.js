//Exercise 3 — Interactive Counter Menu
//Objective
//do while, switch, prompt(), parseInt(), Variables and condition handling

// Instructions
//Create an interactive menu in the browser using JavaScript only.
//The program must:
//1. Display the counter value and the menu with the following options:
//- Increment counter
//- Decrement counter
//- Exit
//2. Allow the user to repeatedly choose an option.
//3. Update and display the counter value accordingly.
//4. Continue running until the user selects Exit.

//Requirements
//-Use only JavaScript (no HTML required).
//-Use prompt() for input.
//-Convert user input using parseInt().
//-Use a do while loop to keep the menu running.
//-Use switch to handle menu options.

//Initialize counter variable
let counter = 0;

//Start the interactive menu loop
let choice;
//Use a do while loop to keep the menu running until the user chooses to exit
do {
    //Display the current counter value and the menu options
    let userInput = prompt(`Counter value: ${counter}\nChoose an option:\n1. Increment counter\n2. Decrement counter\n3. Exit`);
    //Convert user input to an integer
    choice = parseInt(userInput);
    //Use switch to handle the user's choice
    switch (choice) {
        case 1:
            // Increment the counter
            counter++;
            break;
        case 2:
            // Decrement the counter
            counter--;
            break;
        case 3:
            // Exit the menu
            alert("Exiting the counter menu. Goodbye!");
            break;
        default:
            // Handle invalid input
            alert("Invalid option. Please choose 1, 2, or 3.");
    }
// The loop will continue until the user selects option 3 to exit
} while (choice !== 3);