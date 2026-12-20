let themeBtn= document.querySelector("#theme-btn");
let themeTitle= document.querySelector("#theme-title");
let theme= localStorage.getItem("theme");
if(theme==="dark"){
    document.body.classList.add("dark");
}
function updateUi(){
    if(document.body.classList.contains("dark")){
        themeBtn.textContent="Switch to Light";
        themeTitle.textContent="Dark Mode";
    } else {
        themeBtn.textContent="Switch to Dark";
        themeTitle.textContent="Light Mode";
    }


}

themeBtn.addEventListener("click", function(){
    document.body.classList.toggle("dark");
    if(document.body.classList.contains("dark")){
        localStorage.setItem("theme", "dark");
    }else{
        localStorage.setItem("theme", "light");
    }
    updateUi();
})


updateUi();