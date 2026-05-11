document.addEventListener('scroll', function() {
    var header = document.querySelector('header');
    var secondaryHeader = document.querySelector('.secondary-header');
    var heroVideo = document.querySelector('.hero-vid');

    var heroBottom = heroVideo.offsetTop + heroVideo.offsetHeight - 115;
    
    if (window.scrollY >= heroBottom) {
        header.style.backgroundColor = "var(--header-clr-leaf-blur)"; 
        secondaryHeader.style.backgroundColor = "var(--header-clr-leaf-blur)"; 
    } else {
        header.style.backgroundColor = "var(--header-clr-black-blur)"; 
        secondaryHeader.style.backgroundColor = "var(--header-clr-black-blur)"; 
    }
    
});

