document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("admissionForm");

    if (form) {

        form.addEventListener("submit", (e) => {

            e.preventDefault();

            const studentName =
                document.getElementById("studentName").value.trim();

            if (!studentName) {

                alert("Please enter Student Name");
                return;

            }

            alert(
                "Thank you! Your admission enquiry has been submitted successfully."
            );

            form.reset();

        });

        const mobile =
            document.getElementById("mobile").value.trim();

        if (!/^[0-9]{10}$/.test(mobile)) {

            alert("Please enter a valid 10-digit mobile number");

            return;
        }

    }

});