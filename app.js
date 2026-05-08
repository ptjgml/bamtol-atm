const content = document.getElementById("content");

function loadPage(page) {
  fetch(`pages/${page}.html`)
    .then(res => res.text())
    .then(html => {
      content.innerHTML = html;
    });
}

/* 페이지 이동 함수 */
function goMain() {
  loadPage("main");
}

function goPassword() {
  loadPage("password");
}

let password = "";

function press(num) {
  if (password.length < 4) {
    password += num;
    updateDots();
  }
}

function updateDots() {
  const boxes = document.querySelectorAll("#dots .box");

  boxes.forEach((box, index) => {
    if (index < password.length) 
    {
      box.textContent = password[index];   // ⭐ 숫자 표시
      box.classList.add("active");
    } 
    else 
    {
      box.textContent = "";                // ⭐ 비우기
      box.classList.remove("active");
    }
  });
}

function resetPassword() {
  password = "";
  updateDots();
}

function checkPassword() {
  if (password === "0616") 
  {
    goMoney();
  } 
  else 
  {
    document.getElementById("errorModal").style.display = "flex";
    resetPassword();
  }
}

function closeModal(){
  document.getElementById("errorModal").style.display = "none";

  resetPassword();
}

function goMoney() {
  loadPage("money");
}

function goCard() {
    loadPage("card");

    setTimeout(() => {
    goWait();
  }, 6800);  
}

function goWait() {
  loadPage("wait");

  setTimeout(() => {
    goThankyou();
  }, 6800);
}


function goThankyou() {
  loadPage("thankyou");
}

/* 시작 */
loadPage("main");