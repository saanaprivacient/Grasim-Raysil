// UI-only interactions for Raysil landing page clone (carousels, tabs, header, drawer, back-to-top)

$(document).ready(function () {
  // Hide preloader once DOM is ready
  $("#preloader").fadeOut(200);

  // Sticky header on scroll
  $(window).on("scroll", function () {
    if ($(window).scrollTop() >= 60) {
      $("header").addClass("fixed-header");
    } else {
      $("header").removeClass("fixed-header");
    }

    if ($(window).scrollTop() > 300) {
      $("#button").addClass("show");
    } else {
      $("#button").removeClass("show");
    }
  });

  // Back to top smooth scroll
  $("#button").on("click", function (e) {
    e.preventDefault();
    $("html, body").animate({ scrollTop: 0 }, 300);
  });

  // Transforming the Textile Landscape hero/campaign slider
  $("#homeSlider").slick({
    dots: true,
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    fade: true,
    speed: 500,
    autoplay: true,
    cssEase: "ease-in-out"
  });

  // About Raysil image slider
  $(".image-slider").slick({
    dots: true,
    arrows: false,
    infinite: true,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true
  });

  // Our Products synced caption & image sliders
  $("#our-product-caption-slider").slick({
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    arrows: true,
    fade: true,
    cssEase: "ease-in-out",
    asNavFor: "#our-product-image-slider"
  });

  $("#our-product-image-slider").slick({
    arrows: false,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: false,
    asNavFor: "#our-product-caption-slider",
    dots: false
  });

  // Sustainability synced tabs & slider
  $(".home-sus-tabs").slick({
    arrows: false,
    slidesToShow: 5,
    slidesToScroll: 1,
    asNavFor: ".home-sus-slider",
    dots: false,
    variableWidth: true,
    focusOnSelect: true,
    responsive: [
      {
        breakpoint: 576,
        settings: { slidesToShow: 2 }
      }
    ]
  });

  $(".home-sus-slider").slick({
    dots: false,
    arrows: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    centerMode: true,
    centerPadding: 0,
    asNavFor: ".home-sus-tabs",
    responsive: [
      {
        breakpoint: 767.98,
        settings: { slidesToShow: 1 }
      }
    ]
  });

  // Our Stories slider
  $("#homeOurStorySlider").slick({
    dots: true,
    arrows: true,
    infinite: true,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 767.68,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 }
      }
    ]
  });

  // Sustainable Yarn certifications slider
  $("#reinventingSlider").slick({
    dots: false,
    arrows: true,
    infinite: true,
    slidesToShow: 4,
    slidesToScroll: 1,
    autoplay: true,
    responsive: [
      {
        breakpoint: 991,
        settings: { slidesToShow: 3 }
      },
      {
        breakpoint: 767,
        settings: { slidesToShow: 2 }
      },
      {
        breakpoint: 576,
        settings: { slidesToShow: 1 }
      }
    ]
  });

  // Floating inquiry drawer hover UI
  var floatingDrawer = document.getElementById("lube-recommendation-form");
  if (floatingDrawer) {
    floatingDrawer.addEventListener("mouseleave", function () {
      floatingDrawer.classList.add("hide");
    });
    floatingDrawer.addEventListener("mouseenter", function () {
      floatingDrawer.classList.remove("hide");
    });
  }

  // UI-only: disable form submission & external/subpage navigation
  $("#floating-form").on("submit", function (e) {
    e.preventDefault();
  });

  $("a[href='#']").on("click", function (e) {
    e.preventDefault();
  });
});
