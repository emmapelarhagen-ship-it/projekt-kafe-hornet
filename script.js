console.log=("kedjan funkar!!)

    //Steg1: hitta knappen 
    const knapp = document.querySelector(".knapp");
 
    //Steg ": Lyssna på klick
    knapp.addEventListener("click", function () {
        console.log("knappen klickar")
    });