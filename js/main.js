"use strict"
let btnTop = document.querySelector('.arrow');
btnTop.addEventListener('click', topFunction);
window.addEventListener('scroll', scrollFunction);

function topFunction() {
    if (window.scrollY > 0) {
        window.scrollBy(0, -80);
        setTimeout(topFunction, 0);
    }
}

function scrollFunction() {
    if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
        btnTop.style.display = 'block';
    }
    else {
        btnTop.style.display = 'none';
    }
}

$(document).ready(function () {
    $('.slider').slick({
        arrows: true,
        dots: true,
        slidesToShow: 5,
        slidesToScroll: 3,
        infinite: false,
        cssEase: 'linear',
        responsive: [
            {
                breakpoint: 1050,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 800,
                settings: {
                    slidesToShow: 1,
                    slidesToScroll: 1
                }
            }
        ]
    });
});

let btnDownloadMore = document.querySelector('.download-more');
let hideProject = document.querySelector('.hide-project');
btnDownloadMore.addEventListener('click', function () {
    if (hideProject.classList.contains('hide')) {
        hideProject.classList.remove('hide');
        console.log('hide');
        btnDownloadMore.children[0].value = 'Приховати';
    }
    else {
        hideProject.classList.add('hide');
        btnDownloadMore.children[0].value = 'Завантажити ще';
    }

})