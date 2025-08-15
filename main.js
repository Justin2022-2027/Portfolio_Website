// static/js/main.js

document.addEventListener('DOMContentLoaded', function() {
    // Find all image sliders on the page
    const sliders = document.querySelectorAll('.image-slider');

    sliders.forEach(slider => {
        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.prev-btn');
        const nextBtn = slider.querySelector('.next-btn');
        let currentIndex = 0;

        function showSlide(index) {
            // Hide all slides
            slides.forEach(slide => {
                slide.style.display = 'none';
            });
            // Show the correct slide
            slides[index].style.display = 'block';
        }

        // Event listener for the 'Next' button
        if (nextBtn) {
            nextBtn.addEventListener('click', function() {
                // Move to the next slide, wrapping around to the start if at the end
                currentIndex = (currentIndex + 1) % slides.length;
                showSlide(currentIndex);
            });
        }

        // Event listener for the 'Previous' button
        if (prevBtn) {
            prevBtn.addEventListener('click', function() {
                // Move to the previous slide, wrapping around to the end if at the start
                currentIndex = (currentIndex - 1 + slides.length) % slides.length;
                showSlide(currentIndex);
            });
        }

        // Initially show the first slide
        if (slides.length > 0) {
            showSlide(currentIndex);
        }
    });
});