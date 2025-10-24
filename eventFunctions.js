// Function 1: Generate attendee badge
function generateBadge(name, role) {
    return `Name: ${name}, Role: ${role}`;
}

// Function 2: Calculate total cost
function calculateCost(attendees, costPerAttendee) {
    let total = attendees * costPerAttendee;
    if (attendees > 100) {
        total = total * 0.9; // Apply 10% discount
    }
    return total;
}

// Function 3: Validate email
function validateEmail(email) {
    return email.includes("@") && email.includes(".");
}

// Testing
console.log(generateBadge("Alice", "Speaker")); // Name: Alice, Role: Speaker
console.log(calculateCost(120, 25)); // 2700
console.log(calculateCost(50, 25));  // 1250
console.log(validateEmail("test@example.com")); // true
console.log(validateEmail("invalidemail"));     // false
