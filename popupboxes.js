// // JavaScript Part

// Add a button labeled "Show Alert".

// When the button is clicked, show an alert message like:

// Welcome to the Dream Travel Destinations page!
document.addEventListener('DOMContentLoaded', function() {
    // Create the button element
    var button = document.createElement('button');
    button.textContent = 'Show Alert';

    // Append the button to the body
    document.body.appendChild(button);
    
    // Add click event listener to the button
    button.addEventListener('click', function() {
        alert('Welcome to the Dream Travel Destinations page!');
    });
});
