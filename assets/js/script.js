AOS.init();

$('.counter-count').each(function () {
  $(this).prop('Counter', 0).animate({
    Counter: $(this).text()
  }, {
    duration: 8000,
    easing: 'swing',
    step: function (now) {
      $(this).text(Math.ceil(now));
    }
  });
});


$(function () {

  $('.slider img').each(function () {
    $('.slider-thumbnails')
      .append('<div><img src="' + this.src + '"></div>');
  });

  $('.slider').slick({
    slidesToShow: 1,
    arrows: true,
    dots: true,
    infinite: false,
    asNavFor: '.slider-thumbnails'
  });


  $('.slider-thumbnails').slick({
    slidesToShow: 4,
    focusOnSelect: true,
    arrows: false,
    infinite: false,
    asNavFor: '.slider'
  });


  var $dots = $('.slider .slick-dots li');
  if ($dots.length > 4) {
    $dots.slice(4).hide();
  }

});


$(".product .prdct_in .ryt .selct_sec .carts .tops label").click(function () {

  $(this).siblings('.choose').slideDown();
  $(this).parents().siblings().find('.choose').slideUp();


});


$(document).ready(function () {
  $('#addToCart').on('click', function () {
    let plan = $('input[name="Subscription"]:checked').val() || 'none';

    let items = [];


    if (plan === 'single') {
      items.push($('input[name="Fragrance type"]:checked').val());
    } else if (plan === 'double') {
      items.push($('input[name="Fragrance type2"]:checked').val());
      items.push($('input[name="Fragrance type3"]:checked').val());
    }


    let finalUrl = `cart.html?plan=${plan}&items=${items.join(',')}`;
    $(this).attr('href', finalUrl);
  });
});

$(document).ready(function () {

  const urlParams = new URLSearchParams(window.location.search);
  const plan = urlParams.get('plan');
  const items = urlParams.get('items');


  if (plan) {
    $('#display-plan').text(plan.charAt(0).toUpperCase() + plan.slice(1));
  } else {
    $('#display-plan').text('Not Selected');
  }

  if (items) {

    let formattedItems = items.split(',').join(', ');
    $('#display-items').text(formattedItems);
  } else {
    $('#display-items').text('None Selected');
  }
});

document.addEventListener('DOMContentLoaded', function () {
  const allAccordions = document.querySelectorAll('.accordion-collapse');

  allAccordions.forEach((acc) => {
    acc.addEventListener('show.bs.collapse', function () {
      allAccordions.forEach((other) => {
        if (other !== acc) {
          bootstrap.Collapse.getInstance(other)?.hide();
        }
      });
    });
  });
});


("use strict");

/* MOBILE MENU */
$("nav.menu").meanmenu({
  meanMenuClose: "X",
  meanMenuCloseSize: "18px",
  meanScreenWidth: "991",
  meanExpandableChildren: true,
  meanMenuContainer: ".mobile-menu",
  onePage: true,
});
/* WOW ANIMATION SETTING */
var wow = new WOW({
  boxClass: "wow", // default
  animateClass: "animated", // default
  offset: 0, // default
  mobile: true, // default
  live: true, // default
});

(function ($) {
  $(window).on("load", function () {
    $(".fancybox").fancybox();

    /***** Navigation Active Class Query *****/
    $(function ($) {
      var url = window.location.href;
      $("nav ul li a").each(function () {
        if (this.href === url) {
          $(this).closest("li").addClass("active");
        }
      });
    });
  });
})(window.jQuery);
