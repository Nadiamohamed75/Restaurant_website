function openCity(evt, cityName) {
        var i, tabcontent, tablinks;
        tabcontent = document.getElementsByClassName("tabcontent");
        for (i = 0; i < tabcontent.length; i++) {
          tabcontent[i].style.display = "none";
        }
        tablinks = document.getElementsByClassName("tablinks");
        for (i = 0; i < tablinks.length; i++) {
          tablinks[i].className = tablinks[i].className.replace(" active", "");
        }
        document.getElementById(cityName).style.display = "block";
        evt.currentTarget.className += " active";
      }
      document.getElementById("defaultOpen").click();

      // Search function
      function myFunction() {
        let input = document.getElementById("myInput").value.toLowerCase();
        let allCards = document.querySelectorAll(".tabcontent .cards .card");

        allCards.forEach((card) => {
          let title = card.querySelector("h4").textContent.toLowerCase();

          if (title.includes(input)) {
            card.style.display = "flex";
          } else {
            card.style.display = "none";
          }
        });
      }