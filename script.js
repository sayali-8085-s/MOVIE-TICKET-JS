// function showLogin() {
//       document.getElementById("loginModal").style.display = "flex";
//     }
//     function hideLogin() {
//       document.getElementById("loginModal").style.display = "none";
//     }



function toggleNav() {
  const nav = document.getElementById("navMenu");
  nav.classList.toggle("active");
}




  function showLogin() {
    document.getElementById("loginModal").style.display = "flex";
    document.getElementById("signupModal").style.display = "none";
  }

  function hideLogin() {
    document.getElementById("loginModal").style.display = "none";
  }

  function showSignup() {
    document.getElementById("signupModal").style.display = "flex";
    document.getElementById("loginModal").style.display = "none";
  }

  function hideSignup() {
    document.getElementById("signupModal").style.display = "none";
  }

  function switchToLogin() {
    showLogin();
  }



let formvalid = () => {
    let Name = document.querySelector("#signupName").value.trim();
    let Num = document.querySelector("#signupNumber").value.trim();
    let Email = document.querySelector("#signupEmail").value.trim();
    let Pass = document.querySelector("#signupPass").value.trim();
    let Cpass = document.querySelector("#signupCpass").value.trim();

    let Errname = document.querySelector("#errname");
    let Errnum = document.querySelector("#errnum");
    let Erremail = document.querySelector("#erremail2");
    let Errpass = document.querySelector("#errpass2");
    let Errcpass = document.querySelector("#errcpass");

    // Reset errors and borders
    [Errname, Errnum, Erremail, Errpass, Errcpass].forEach(el => el.innerHTML = "");
    ["#signupName", "#signupNumber", "#signupEmail", "#signupPass", "#signupCpass"].forEach(sel => {
        document.querySelector(sel).style.border = "";
    });

    // Name
    if (!Name) {
        Errname.innerHTML = "Please enter Name";
        document.querySelector("#signupName").style.border = "1px solid red";
        return false;
    }

    // Number
    if (!Num) {
        Errnum.innerHTML = "Please enter Number";
        document.querySelector("#signupNumber").placeholder = "Enter a number";
        document.querySelector("#signupNumber").style.border = "1px solid red";
        return false;
    }
    if (!/^\d+$/.test(Num)) {
        Errnum.innerHTML = "Enter only numbers";
        return false;
    }
    if (Num.length !== 10) {
        Errnum.innerHTML = "Enter valid 10-digit number";
        return false;
    }

    // Email
    if (!Email) {
        Erremail.innerHTML = "Please enter Email";
        document.querySelector("#signupEmail").style.border = "1px solid red";
        return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(Email)) {
        Erremail.innerHTML = "Please enter a valid Email";
        return false;
    }

    // Password
    if (!Pass) {
        Errpass.innerHTML = "Please enter Password";
        document.querySelector("#signupPass").style.border = "1px solid red";
        return false;
    }
    if (!(/[@$#]/.test(Pass) && /\d/.test(Pass) && /[A-Z]/.test(Pass) && /[a-z]/.test(Pass))) {
        Errpass.innerHTML = "Password must include A-Z, a-z, 0-9 and @$#";
        return false;
    }

    // Confirm password
    if (!Cpass) {
        Errcpass.innerHTML = "Please confirm Password";
        document.querySelector("#signupCpass").style.border = "1px solid red";
        return false;
    }
    if (Cpass !== Pass) {
        Errcpass.innerHTML = "Passwords do not match";
        document.querySelector("#signupCpass").value = "";
        document.querySelector("#signupCpass").focus();
        return false;
    }

    // Store details in localStorage
    localStorage.setItem("name", Name);
    localStorage.setItem("number", Num);
    localStorage.setItem("email", Email);
    localStorage.setItem("password", Pass);

    return true;
}


// login

let loginvalid = (event) => {
    if (event) event.preventDefault(); // prevent page refresh

    let loginEmail = document.querySelector('#loginEmail').value.trim().toLowerCase();
    let loginPass = document.querySelector('#loginPass').value.trim();

    let localEmail = (localStorage.getItem("email") || "").toLowerCase();
    let localPass = localStorage.getItem("password") || "";

    if (loginEmail === localEmail && loginPass === localPass) {
        location.href = "index.html"; // redirect on success
    } else {
        swal({
            title: "Login Failed!",
            text: "Invalid email or password. Please try again.",
            icon: "error",
            button: "OK"
        });
    }

    return false;
}



// movire model


// Open Popup Function
const popup = document.getElementById("moviePopup");

// Close popup function (used by &times;)
function closePopup() {
    popup.style.display = "none";
}

// Close popup when clicking outside the content
window.addEventListener("click", function(e) {
    if (e.target === popup) {
        closePopup();
    }
});





function openPopup1(title, des, year, img, rating) {
    console.log("Title parameter:", title);

    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = des; // use 'des' here
    document.getElementById('year').textContent = year;
    document.getElementById("popupImage").src = "images/m1.jpeg"; // use the passed image
    
    document.querySelector('.popup-rating').innerHTML = `⭐ ${rating}`;
    document.getElementById("moviePopup").style.display = "flex";
}


// function openPopup200(title, desc, year,img ,rating) {
//      console.log("Title parameter:", title);

    
//     document.getElementById("popupTitle").textContent = title;
//     document.getElementById("popupDescription").textContent = desc;
//       document.getElementById('year').textContent = year;
//     document.getElementById("popupImage").src = "images/m2.png";
//      document.querySelector('.popup-rating').innerHTML = `⭐ ${rating}`;
//     document.getElementById("moviePopup").style.display = "flex";
// }

function openPopup3(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m3.webp";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup4(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m4.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup5(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m5.avif";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup6(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m6.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup7(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m7.avif";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup8(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m8.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup9(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m9.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup10(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m10.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup11(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m11.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup12(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/12.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}


function openPopup60(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/6.0.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup61(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m6.1.1.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

function openPopup21(title, desc, img) {
     console.log("Title parameter:", title);

    
    document.getElementById("popupTitle").textContent = title;
    document.getElementById("popupDescription").textContent = desc;
    document.getElementById("popupImage").src = "images/m21.jpg";
    document.getElementById("moviePopup").style.display = "flex";
}

