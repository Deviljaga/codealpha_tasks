function fillDateFields() {
    const dob = document.getElementById("dob").value;
    if (!dob) return;

    const date = new Date(dob);
    document.getElementById("day").value = date.getDate();
    document.getElementById("month").value = date.getMonth() + 1;
    document.getElementById("year").value = date.getFullYear();
}

function calculateAge() {
    const day = parseInt(document.getElementById("day").value);
    const month = parseInt(document.getElementById("month").value) - 1;
    const year = parseInt(document.getElementById("year").value);

    const error = document.getElementById("error");
    const result = document.getElementById("result");

    error.textContent = "";
    result.textContent = "";

    if (isNaN(day) || isNaN(month) || isNaN(year)) {
        error.textContent = "Please select or enter a valid date.";
        return;
    }

    const birthDate = new Date(year, month, day);
    const today = new Date();

    if (birthDate > today) {
        error.textContent = "Date of birth cannot be in the future.";
        return;
    }

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        const lastMonth = new Date(today.getFullYear(), today.getMonth(), 0);
        days += lastMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    result.innerHTML = `
        🎉 Your Age is <br>
        <strong>${years}</strong> Years,
        <strong>${months}</strong> Months,
        <strong>${days}</strong> Days
    `;
}
