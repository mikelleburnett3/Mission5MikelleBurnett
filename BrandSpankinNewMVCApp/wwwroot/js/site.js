$("#btnCalculate").click(function () {
    // 1. Get the values from the HTML boxes [cite: 14]
    // We use parseFloat to turn the text strings into numbers
    var hours = parseFloat($("#txtHours").val());
    var rate = parseFloat($("#txtRate").val());

    // 2. Validation: Make sure the number is positive 
    if (hours <= 0 || isNaN(hours)) {
        alert("Please enter a positive number of hours.");
        $("#txtTotal").val(""); // Clear the total if invalid
    }
    else {
        // 3. Perform the calculation [cite: 11]
        var total = hours * rate;

        // 4. Output the result to the total box [cite: 18]
        // .toFixed(2) makes it look like currency (e.g., 100.00)
        $("#txtTotal").val(total.toFixed(2));
    }
});