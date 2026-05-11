document.addEventListener("DOMContentLoaded", function() {

    var menu_popup = document.getElementById("menu-popup")
    var hbg_text = document.getElementById("open-hbg-one");
    var hbg_icon = document.getElementById("open-hbg-two");
        
    hbg_text.onclick = function() {
        if (menu_popup.style.display === 'block') {
            menu_popup.style.display = 'none';
        } else {
            menu_popup.style.display = 'block';
        }
     }

    hbg_icon.onclick = function() {
        if (menu_popup.style.display === 'block') {
            menu_popup.style.display = 'none';
        } else {
            menu_popup.style.display = 'block';
        }
    }

    });
