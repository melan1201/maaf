function openLetter() {

    document.getElementById("landing").style.opacity = "0";

    setTimeout(() => {

        document.getElementById("landing").style.display = "none";

        document.getElementById("letter").classList.add("show");

    }, 600);

}