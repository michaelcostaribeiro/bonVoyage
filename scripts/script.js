function showNav() {
    if (IsNavVisible){
        showNavButtons.style.display = 'block';
        navButtons.style.display = 'none' 
        IsNavVisible = false
    }else{
        showNavButtons.style.display = 'none';
        navButtons.style.display = 'flex' 
        IsNavVisible = true
    }
}



const showNavButtons = document.getElementsByClassName('showNavButtons')[0]
const navButtons = document.getElementsByClassName('navButtons')[0]

let IsNavVisible


showNavButtons.addEventListener('click', showNav)
navButtons.addEventListener('click', showNav)
