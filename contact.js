"use strict";

// If your starter file already has the contacts array,
// keep that one and remove this sample array.
const contacts = [
    "1|Scott|scott@murach.com|123-456-7890",
    "2|Joel|joel@murach.com|234-567-8901",
    "3|Mike|mike@murach.com|345-678-9012",
    "4|Rachel|rachel@murach.com|456-789-0123",
    "5|Sophie|sophie@murach.com|567-890-1234"
];

let command;

do {
    command = prompt(
        "Contact Viewer\n\n" +
        "list - List all contacts\n" +
        "get # - Get contact by number\n" +
        "exit - Exit application\n\n" +
        "Enter command:"
    );

    if (command === null) {
        break; // user clicked Cancel
    }

    command = command.trim().toLowerCase();

    if (command === "list") {
        let contactList = "";

        for (let i = 0; i < contacts.length; i++) {
            let contactData = contacts[i].split("|");
            contactList += contactData[0] + ": " + contactData[1] + "\n";
        }

        alert(contactList);
    }
    else if (command.startsWith("get ")) {
        let number = command.substring(4).trim();
        let found = false;

        for (let i = 0; i < contacts.length; i++) {
            let contactData = contacts[i].split("|");

            if (contactData[0] === number) {
                alert(
                    "Contact #" + contactData[0] + "\n" +
                    "Name: " + contactData[1] + "\n" +
                    "Email: " + contactData[2] + "\n" +
                    "Phone: " + contactData[3]
                );
                found = true;
                break;
            }
        }

        if (!found) {
            alert("Contact not found.");
        }
    }
    else if (command === "exit") {
        alert("Goodbye!");
    }
    else {
        alert("Invalid command.");
    }

} while (command !== "exit");