/*
Author: Guitel Desmont
Date: 12/18/26
File: script.js for Key Gym
*/

const classSchedule = [
    {
        day: "Monday",
        time: "6:00 AM",
        program: "Army Training",
        trainer: "Marcus Vance"
    },
    {
        day: "Monday",
        time: "6:00 PM",
        program: "Cardio",
        trainer: "Elena Jackson & Miriam J"
    },
    {
        day: "Tuesday",
        time: "8:00 AM",
        program: "Calisthenics",
        trainer: "Chris Johnson"
    },
    {
        day: "Wednesday",
        time: "5:00 PM",
        program: "Equipment Training",
        trainer: "Jesus Martinez"
    },
    {
        day: "Thursday",
        time: "6:00 AM",
        program: "Army Training",
        trainer: "Marcus Vance"
    },
    {
        day: "Thursday",
        time: "6:00 PM",
        program: "Cardio",
        trainer: "Elena Jackson & Miriam J"
    },
    {
        day: "Friday",
        time: "8:00 AM",
        program: "Calisthenics",
        trainer: "Chris Johnson"
    },
    {
        day: "Saturday",
        time: "10:00 AM",
        program: "Equipment Training",
        trainer: "Jesus Martinez"
    }
];
/* DOM elements */
const scheduleBody = document.getElementById("schedule-body");
const trainerButtons = document.querySelectorAll(".trainer-btn");
const classStatus = document.getElementById("cs");
const showAllBtn = document.getElementById("show-all-btn");


if (scheduleBody) {
    function displaySchedule(schedule) {
        scheduleBody.innerHTML = "";


        for (let i = 0; i < schedule.length; i++) {
            
            const row = document.createElement("tr");

            // 4. Create four table cells
            const dayCell = document.createElement("td");
            const timeCell = document.createElement("td");
            const programCell = document.createElement("td");
            const trainerCell = document.createElement("td");

            
            dayCell.textContent = schedule[i].day;
            timeCell.textContent = schedule[i].time;
            programCell.textContent = schedule[i].program;
            trainerCell.textContent = schedule[i].trainer;

            
            row.appendChild(dayCell);
            row.appendChild(timeCell);
            row.appendChild(programCell);
            row.appendChild(trainerCell);

            
            scheduleBody.appendChild(row);
        }
    }

    
    displaySchedule(classSchedule);
for (let i = 0; i < trainerButtons.length; i++) {
        trainerButtons[i].addEventListener("click", function () {
            const selectedTrainer = trainerButtons[i].dataset.trainer;
            classStatus.textContent = "Showing classes for " + selectedTrainer;

            const filteredSchedule = [];

            for (let j = 0; j < classSchedule.length; j++) {
                if (classSchedule[j].trainer === selectedTrainer) {
                    filteredSchedule.push(classSchedule[j]);
                }
            }

            displaySchedule(filteredSchedule);
        });
    }

    showAllBtn.addEventListener("click", function () {
        displaySchedule(classSchedule);
        classStatus.textContent = "Showing all classes";
    });
}

const registrationForm = document.getElementById("registration-form");
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const program = document.getElementById("program");
const trainer = document.getElementById("trainer");
const freeTrial = document.getElementById("free-trial");
const terms = document.getElementById("terms");
const formMessage = document.getElementById("form-message");

if (registrationForm) {
    registrationForm.addEventListener("submit", function (event) {
        event.preventDefault();


        // 1. Retrieve the values
        const fname = firstName.value.trim();
        const lname = lastName.value.trim();
        const emailValue = email.value.trim();
        const phoneValue = phone.value.trim();
        const selectedProgram = program.value;
        const selectedTrainer = trainer.value;
        const wantsTrial = freeTrial.checked;
        const acceptedTerms = terms.checked;

        
        const selectedMembership = document.querySelector('input[name="membership"]:checked');

       
        if (fname === "" || lname === "") {
            formMessage.textContent = "Please enter both your first and last name.";
            return;
        }

               
        const validCharsPattern = /^[0-9()\-.\s]+$/;
        const digitsOnly = phoneValue.replace(/[()\-.\s]/g, "");

        if (!validCharsPattern.test(phoneValue) || digitsOnly.length !== 10) {
            formMessage.textContent = "Please enter a valid 10-digit phone number (e.g., 718-555-1234).";
            return;
        }


        if (!selectedMembership) {
            formMessage.textContent = "Please select a membership option.";
            return;
        }

        if (!acceptedTerms) {
            formMessage.textContent = "Please agree to the Key Gym terms and conditions.";
            return;
        
        }
      
        let membershipType;

        switch (selectedMembership.value) {
            case "monthly":
                membershipType = "Monthly Membership";
                break;
            case "annual":
                membershipType = "Annual Membership";
                break;
            default:
                formMessage.textContent = "Invalid membership selection. Please try again.";
                return;
        }

       
        if (wantsTrial) {
            formMessage.textContent = "Thank you, " + fname + " " + lname + "! Your " + membershipType + " registration with a Free Trial session has been recorded. (Demo only: no actual membership has been processed.)";
        } else {
            formMessage.textContent = "Thank you, " + fname + " " + lname + "! Your " + membershipType + " registration has been recorded. (Demo only: no actual membership has been processed.)";
        }
    });


    registrationForm.addEventListener("reset", function () {
        formMessage.textContent = "";
    });
}


