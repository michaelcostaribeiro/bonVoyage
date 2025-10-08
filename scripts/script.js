// nav interaction
function showNav() {
    if (IsNavVisible) {
        showNavButtons.style.display = 'block';
        navButtons.style.display = 'none'
        IsNavVisible = false
    } else {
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

const packs = document.querySelectorAll('.pack')
const dots = document.querySelectorAll('.dot')

function scrollCarousel(direction) {
    const scrollDistance = carousel.firstElementChild.clientWidth;
    if (direction === 'left')
        carousel.scrollBy(-scrollDistance, 0)
    else
        carousel.scrollBy(scrollDistance, 0)


}

leftButton.addEventListener('click', function () {
    scrollCarousel('left')
})

rightButton.addEventListener('click', function () {
    scrollCarousel('right')
})


// carousel circles
const carouselDotsContainer = document.querySelector('.carouselDotsContainer')


packs.forEach((item, index) => {
    const dot = document.createElement('span')
    dot.classList.add('dot')
    if (index === 0) dot.classList.add('active')


    dot.addEventListener('click', function () {
        packs[index].scrollIntoView({
            block: 'nearest'
        })
    })

    carouselDotsContainer.appendChild(dot)
})

carousel.addEventListener('scroll', () => {
    const dots = document.querySelectorAll('.dot')
    setTimeout(()=> updateDotColor(dots[getActiveItemIndex()]),100)
})

function getActiveItemIndex() {
    const currentScroll = carousel.scrollLeft;
    const itemWidth = packs[0].clientWidth
    return Math.round(currentScroll / itemWidth);
}



function updateDotColor(dot) {
    const dotList = document.querySelectorAll('.dot')
    dotList.forEach((currentDot) => currentDot.classList.remove('active'))
    dot.classList.add('active')
}


// FAQ

let questions = document.querySelectorAll('.question')

questions.forEach((question) => {
    question.nextElementSibling.style.display = 'none'
    question.addEventListener('click', function () {
        let questionText = question.nextElementSibling
        let questionDisplay = questionText.style.display

        if (questionDisplay === 'none') {
            questionText.style.display = 'block'
        } else if (questionDisplay === 'block') {
            questionText.style.display = 'none'

        }
    })
})

