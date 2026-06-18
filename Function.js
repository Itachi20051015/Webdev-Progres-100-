
function showSection(sectionId){

    const sections = document.querySelectorAll(".content");

    sections.forEach(section=>{
        section.classList.add("hidden");
    });

    document.getElementById(sectionId)
    .classList.remove("hidden");

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });
}

function showMessage() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let userMessage = document.getElementById("Messages").value;

    let message = document.getElementById("message");

    if(name === "" || email === "" || userMessage === ""){

        message.innerHTML =
        "Please fill in all fields.";

    }else{

        message.innerHTML =
        "Thank you, <strong>" +
        name +
        "</strong>! Your message has been sent.";

        // Display in browser console
        console.log("=== New Message ===");
        console.log("Name:", name);
        console.log("Email:", email);
        console.log("Message:", userMessage);
        console.log("===================");
    }
}
