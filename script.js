// Function to handle the calculation logic
function calculateInterest() {
    // 1. Get the input elements
    const principalInput = document.getElementById('principal');
    const rateInput = document.getElementById('rate');
    const timeInput = document.getElementById('time');
    
    // 2. Get the output elements
    const interestOutput = document.getElementById('interest-output');
    const totalOutput = document.getElementById('total-output');
    
    // 3. Convert input values to numbers (CRITICAL for mathematical operations)
    const principal = parseFloat(principalInput.value);
    const rate = parseFloat(rateInput.value);
    const time = parseFloat(timeInput.value);
    
    // 4. Input Validation (SHOWS PROBLEM-SOLVING ABILITY)
    if (isNaN(principal) || isNaN(rate) || isNaN(time) || principal <= 0 || rate <= 0 || time <= 0) {
        interestOutput.innerHTML = '<span style="color: red;">Please enter valid positive numbers for all fields.</span>';
        totalOutput.textContent = 'Total Amount (Principal + Interest): N/A';
        return; // Stop the function if validation fails
    }
    
    // 5. Calculate Simple Interest (SI = P * R * T / 100)
    const simpleInterest = (principal * rate * time) / 100;
    
    // 6. Calculate the Total Amount (Amount = Principal + Interest)
    const totalAmount = principal + simpleInterest;
    
    // 7. Format the results for display (Important for user experience)
    const formattedInterest = simpleInterest.toFixed(2);
    const formattedTotal = totalAmount.toFixed(2);
    
    // 8. Display the results
    interestOutput.textContent = `Total Interest: $${formattedInterest}`;
    totalOutput.textContent = `Total Amount (Principal + Interest): $${formattedTotal}`;
}

// Attach the function to the button click event
document.getElementById('calculate-btn').addEventListener('click', calculateInterest);

// Optional: Run the calculation on page load with default values
window.onload = calculateInterest;