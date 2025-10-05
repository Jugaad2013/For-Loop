function generateStars(){
    const container = document.getElementById("star-container");
    container.innerHTML = "";
    for(let i = 1; i <= 10; i++){
        container.innerHTML += "⭐"
    } 
}