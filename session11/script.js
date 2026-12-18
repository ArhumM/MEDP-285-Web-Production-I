
$(document).ready(function() {

    // Make sidebar ingredients draggable
    $(".ingredient").draggable({
        helper: "clone",
        appendTo: "body",
        revert: "invalid",
        zIndex: 1000
    });

    // Allow ingredients to be dropped anywhere
    $("#burger").droppable({

        accept: ".ingredient",

        drop: function(event, ui) {

            // Create a copy of the dropped image
            let ingredient = $("<img>");

            ingredient.attr("src", ui.draggable.attr("src"));
            ingredient.addClass("placed-ingredient");

            // Get mouse position relative to workspace
            let offset = $(this).offset();

            let x = event.pageX - offset.left;
            let y = event.pageY - offset.top;

            // Place image where it was dropped
            ingredient.css({
                left: x - 75,
                top: y - 40
            });

            // Add ingredient to workspace
            $(this).append(ingredient);

            // Make placed ingredient draggable too
            ingredient.draggable({
                containment: "parent"
            });

        }

    });

    // Clear workspace
    $("#clear").click(function() {
        $("#burger").empty();
    });

});
