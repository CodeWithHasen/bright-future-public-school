$(document).ready(function () {

    console.log(
        "Bright Future Public School Website Loaded Successfully"
    );

    $(".custom-card").hover(
        function () {
            $(this).addClass("shadow-lg");
        },
        function () {
            $(this).removeClass("shadow-lg");
        }
    );


    const currentPage =
    window.location.pathname.split("/").pop() || "index.html";

    $(".nav-link, .dropdown-item").each(function () {

        const link = $(this).attr("href");

        if (link === currentPage) {

            $(this).addClass("active");
        }
    });


    $("a[href^='#']").click(function (e) {

        const target = $(this.hash);

        if (target.length) {

            e.preventDefault();

            $("html, body").animate({
                scrollTop: target.offset().top - 80
            }, 800);
        }
    });

});