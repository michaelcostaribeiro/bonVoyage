// nav interaction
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


// carousel interaction
const carousel = document.getElementsByClassName('carousel')[0]

const leftButton = document.getElementById('leftButton')
const rightButton = document.getElementById('rightButton')

function scrollCarousel(direction){
    if(direction === 'left'){
        carousel.scrollBy(-20,0)
    }else{
        carousel.scrollBy(20,0)
    }
}

leftButton.addEventListener('click', function() {
    scrollCarousel('left')
} )

rightButton.addEventListener('click', function() {
    scrollCarousel('right')
} )


// carousel circles
const carouselDotsContainer = document.querySelector('.carouselDotsContainer')
const cars = document.querySelectorAll('.car')

cars.forEach((item, index) => {
    const dot = document.createElement('span')
    dot.classList.add('dot')

    dot.addEventListener('click', function(){
        cars[index].scrollIntoView({
            block:'nearest'
        })
        console.log(dot.classList)
        updateDotColor(dot)
        console.log('bolinha ', index,' apertada')
    })

    carouselDotsContainer.appendChild(dot)
    
})

function updateDotColor(dot) {
    const dotList = document.querySelectorAll('.dot')
    dotList.forEach((currentDot)=>{
        currentDot.classList.remove('active')
    })
    dot.classList.add('active')
}
