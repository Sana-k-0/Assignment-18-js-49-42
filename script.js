//Ques 1
function showData(event) {
            event.preventDefault();

            let name = document.getElementById("name").value;
            let email = document.getElementById("email").value;
            let password = document.getElementById("password").value;

            document.getElementById("result").innerHTML =
                "<h3>Submitted Data</h3>" +
                "Name: " + name + "<br>" +
                "Email: " + email + "<br>" +
                "Password: " + password;
        }

//Ques 2

function expandParagraph() {
            var expandPara =
                "Elephants are the largest land animals on Earth. They are known for their long trunks, large ears, and tusks made of ivory. " +
                "Elephants are highly intelligent and social creatures, living in groups called herds. They communicate using sounds, gestures, and even vibrations through the ground. " +
                "Elephants are herbivores, feeding on grass, leaves, and fruits, and they play an important role in maintaining their ecosystems. " +
                "Elephants are gentle giants that care deeply for their family members.";

            document.getElementById("para").innerHTML = expandPara;
        }

//Ques 3

// dont understand