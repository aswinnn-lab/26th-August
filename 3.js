function sendPost(){
    const paragraph=document.querySelector("p");
    const written=document.getElementById("sendText").value;
    paragraph.innerHTML=written;
}