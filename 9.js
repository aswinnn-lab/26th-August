function submit() {
    const sent=document.getElementById("emailInput").value;
    const paragraph=document.querySelector("p");
    paragraph.innerHTML= "the email entered is  "+ sent;
}