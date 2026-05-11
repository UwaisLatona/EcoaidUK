document.addEventListener("DOMContentLoaded", function() {


    

    // ARTICLE 1 ------------------------------------------------------
    var article_card_1 = document.getElementById("open-article-one");
    var article_1 = document.getElementById("article-one");
    var close_btn = document.getElementById("close-article-one");

    article_card_1.onclick = function() {
        article_1.style.display = 'block';
    };


    close_btn.onclick = function() {
        article_1.style.display = 'none';
    }
    
    
    // ARTICLE 2 ------------------------------------------------------
    var article_card_2 = document.getElementById("open-article-two");
    var article_2 = document.getElementById("article-two");
    var close_btn_2 = document.getElementById("close-article-two");

    article_card_2.onclick = function() {
        article_2.style.display = 'block';
    };

    close_btn_2.onclick = function() {
        article_2.style.display = 'none';
    }

    
    // ARTICLE 3 ------------------------------------------------------
    var article_card_3 = document.getElementById("open-article-three");
    var article_3 = document.getElementById("article-three");
    var close_btn_3 = document.getElementById("close-article-three");
    
    article_card_3.onclick = function() {
        article_3.style.display = 'block';
    };

    close_btn_3.onclick = function() {
        article_3.style.display = 'none';
    }
    

  });
  
