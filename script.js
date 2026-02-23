const slider = document.getElementById("slider");
    const slides = slider.children;
    let index = 0;

    const firstClone = slides[0].cloneNode(true);
    slider.appendChild(firstClone);

    const totalSlides = slider.children.length;

    function slideImages(){
        index++;
        slider.style.transform = `translateY(-${index * 500}px)`;

    if(index === totalSlides - 1){
            setTimeout(() => {
                slider.style.transition = "none";
                slider.style.transform = "translateY(0px)";
                index = 0;

                setTimeout(() => {
                    slider.style.transition = "transform 1s ease-in-out";
                }, 50);
            }, 1000);
        }
    }

    setInterval(slideImages, 2000); 