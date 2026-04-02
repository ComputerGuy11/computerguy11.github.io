  let slideIndex = 1;
  showSlides(slideIndex);
  function plusguyslides(n) {
    showSlides(slideIndex += n)
  }
  function currentSlide(n){
  showSlides(slideIndex = n);
  }
  function showSlides(n)
  {
    let i;
    let slides = document.getElementsByClassName("macguyslide");
    if (n > slides.length) {slideIndex = 1}
    if (n < 1) {slideIndex = slides.length}
    for (i = 0; i < slides.length; i++) {
      slides[i].style.display = "none";
    }
    slides[slideIndex-1].style.display = "block";
    //slides[slideIndex-1].className += " active";
  }


    let slideIndexcomp = 1;
  showSlidescomp(slideIndexcomp);
  function pluscompslides(n) {
    showSlidescomp(slideIndexcomp += n)
  }
  function currentSlidecomp(n){
  showSlidescomp(slideIndexcomp = n);
  }
  function showSlidescomp(n)
  {
    let i;
    let slidescomp = document.getElementsByClassName("maccompslide");
    if (n > slidescomp.length) {slideIndexcomp = 1}
    if (n < 1) {slideIndexcomp = slidescomp.length}
    for (i = 0; i < slidescomp.length; i++) {
      slidescomp[i].style.display = "none";
    }
    slidescomp[slideIndexcomp-1].style.display = "block";
    //slides[slideIndex-1].className += " active";
  }