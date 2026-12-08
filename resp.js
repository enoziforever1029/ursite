        function navResp(x) {
            var Hresp = document.getElementById("TopNav");
            var Fresp = document.getElementById("footerResp")
            if (x.matches) { // If media query matches
                Hresp.className = "responsiveLinks";
                Fresp.className = "footerRow"
            } 
            else {
                Hresp.className = "header-right";
                Fresp.className = "footer"
            }
        }

        // Create a MediaQueryList object
        var x = window.matchMedia("(max-width: 500px)")

        // Call listener function at run time
        navResp(x);

        // Attach listener function on state changes
        x.addEventListener("change", function() {
            navResp(x);
        });

        function menuClick() {
            var x = document.getElementById("TopNav");
            if (x.classList.contains("display")) {
                x.classList.remove("display");
            } else {
                x.classList.add("display");
            }
        }

