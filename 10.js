const username= "Ashwin";

function share() {
    const post=document.getElementById("postText").value;
    const paragraph=document.getElementById("posts");
    paragraph.innerHTML= paragraph.innerHTML + "<br>";
    paragraph.innerHTML=paragraph.innerHTML+username+ " :" + post;

}