$(document).ready(function() {


    // Section dropdowns
    $(".section h2").click(function() {

        $(this).next(".content").slideToggle();

    });

});