<script>

// Form Validation Function

function validateForm() {

    let name = document.forms["eventForm"]["name"].value;

    let email = document.forms["eventForm"]["email"].value;

    let phone = document.forms["eventForm"]["phone"].value;

    let gender = document.querySelector('input[name="gender"]:checked');

    let mode = document.querySelector('input[name="mode"]:checked');

    let confirmBox = document.forms["eventForm"]["confirm"].checked;

    // Name Validation

    if (name == "") {

        alert("Please enter your name");

        return false;

    }

    // Email Validation

    if (email == "" || !email.includes("@")) {

        alert("Please enter a valid email address");

        return false;

    }

    // Phone Validation

    if (phone.length != 10 || isNaN(phone)) {

        alert("Enter a valid 10-digit phone number");

        return false;

    }

    // Gender Validation

    if (!gender) {

        alert("Please select your gender");

        return false;

    }

    // Mode Validation

    if (!mode) {

        alert("Please select mode of participation");

        return false;

    }

    // Confirmation Checkbox

    if (!confirmBox) {

        alert("Please confirm that details are correct");

        return false;

    }

    alert("Registration Successful!");

    return true;

}

</script>