// نمایش استوری
function showStory(imageSrc) {
    const storyPopup = document.getElementById("story-popup");
    const storyImg = document.getElementById("story-img");

    storyImg.src = imageSrc;
    storyPopup.style.display = "flex";
}

// بستن استوری
function closeStory() {
    document.getElementById("story-popup").style.display = "none";
}

//منو. چند سطحی
const categoryToggle = document.querySelector('.category-toggle');
const megaMenu = document.querySelector('.mega-menu');
const hasMegaMenu = document.querySelector('.has-mega-menu');

let isMenuOpen = false;

categoryToggle.addEventListener('click', (e) => 
{
    e.preventDefault(); // جلوگیری از پرش صفحه
    isMenuOpen = !isMenuOpen;
    megaMenu.style.display = isMenuOpen ? 'flex' : 'none';
});

hasMegaMenu.addEventListener('mouseenter', () => {
    if (isMenuOpen) {
        megaMenu.style.display = 'flex';
    }
});

hasMegaMenu.addEventListener('mouseleave', () => {
    if (isMenuOpen) {
        megaMenu.style.display = 'none';
        isMenuOpen = false;
    }
});


//تایمر

function startCountdown(durationInSeconds, displayElement) {
    let timer = durationInSeconds, hours, minutes, seconds;
    setInterval(function () {
        hours = Math.floor(timer / 3600);
        minutes = Math.floor((timer % 3600) / 60);
        seconds = timer % 60;

        hours = hours < 10 ? "0" + hours : hours;
        minutes = minutes < 10 ? "0" + minutes : minutes;
        seconds = seconds < 10 ? "0" + seconds : seconds;

        displayElement.textContent = hours + ":" + minutes + ":" + seconds;

        if (--timer < 0) {
            timer = 0; // وقتی تایمر به صفر رسید متوقف شود
        }
    }, 1000);
}

document.addEventListener("DOMContentLoaded", function() {
    let display = document.getElementById("timer");
    startCountdown(8 * 3600, display); // 8 ساعت معادل 28800 ثانیه
});

//منو
document.addEventListener("DOMContentLoaded", function () 
{
    const dropdown = document.querySelector(".dropdown");
    const dropdownMenu = document.querySelector(".dropdown-menu");

    dropdown.addEventListener("click", function (event) {
        event.stopPropagation();
        dropdownMenu.classList.toggle("active");
    });

    document.addEventListener("click", function (event) {
        if (!dropdown.contains(event.target)) {
            dropdownMenu.classList.remove("active");
        }
    });
});

 //دایره بیشتر دسته بندی
function scrollToTop() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }


  function toggleMore() {
    const popup = document.getElementById('morePopup');
    popup.classList.toggle('active');
  }

  document.addEventListener("click", function (e) {
    const popup = document.getElementById("morePopup");
    if (
      !e.target.closest(".more-container") &&
      !e.target.closest(".more-popup")
    ) {
      popup.classList.remove("active");
    }
  });  

  //سوپر مارکت کشویی
  const btn = document.getElementById("superBtn");

  // بعد از 2 ثانیه باز میشه
  setTimeout(() => {
    btn.classList.add("expand");
  }, 2000);

  // بعد از 6 ثانیه دوباره بسته میشه
  setTimeout(() => {
    btn.classList.remove("expand");
  }, 6000);



    function openModal() {
      document.getElementById("modalOverlay").style.display = "block";
    }
  
    function closeModal() {
      document.getElementById("modalOverlay").style.display = "none";
    }

//storyyyy

    function showStory(videoSrc) {
      var popup = document.getElementById('story-popup');
      var video = document.getElementById('story-video');
      var progress = document.getElementById('progress');
    
      popup.classList.add('active');
      video.src = videoSrc;
      video.play();
    
      // آپدیت نوار پیشرفت
      video.ontimeupdate = function() {
        var percentage = (video.currentTime / video.duration) * 100;
        progress.style.width = percentage + "%";
      };
    }
    
    function closeStory() {
      var popup = document.getElementById('story-popup');
      var video = document.getElementById('story-video');
    
      popup.classList.remove('active');
      video.pause();
      video.currentTime = 0;
      video.src = "";
    }
    


  const input = document.getElementById('searchInput');
  const dropdown = document.getElementById('searchDropdown');

  input.addEventListener('focus', () => {
    dropdown.classList.remove('hidden');
  });

  document.addEventListener('click', (event) => {
    if (
      !event.target.closest('.search-box') &&
      !event.target.closest('#searchDropdown')
    ) {
      dropdown.classList.add('hidden');
    }
  });

  function toggleSupportBox() {
    const box = document.getElementById('supportBox');
    box.style.display = box.style.display === 'block' ? 'none' : 'block';
  }

  function toggleAnswer(el) {
    const answer = el.querySelector('.answer');
    answer.style.display = answer.style.display === 'block' ? 'none' : 'block';
  }


