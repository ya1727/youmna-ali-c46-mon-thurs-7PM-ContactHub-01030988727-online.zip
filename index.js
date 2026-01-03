

 // GET ELEMENT FROM HTML BY ID
var personNameInput = document.getElementById('fullName')
var personPhoneNumberInput = document.getElementById('phoneNumber')
var personEmailInput = document.getElementById('email')
var personAddressInput = document.getElementById('address')
var personGroupInput = document.getElementById('group')
var personNotesInput = document.getElementById('notes')
var personFavInput = document.getElementById('fav')
var personEmgInput = document.getElementById('emg')
var searchInput = document.getElementById('searchInput')

console.log(personNameInput , personEmailInput ,personAddressInput , personEmgInput ,personFavInput);


var personInfoContianer =[]

if(localStorage.getItem('personInfoStorage') !==null ){
personInfoContianer=JSON.parse(localStorage.getItem('personInfoStorage'))
displayContacts()

}

 // LOCALSTORAGE
function saveToLocalStorage() {
  localStorage.setItem("contacts", JSON.stringify(personInfoContianer));
}

// ADD
function addContent() {

    if (!validateForm()) {
    return;

    }

  var personInfo = {
    name: personNameInput.value,
    phoneNumber: personPhoneNumberInput.value,
    emailAddress: personEmailInput.value,
    address: personAddressInput.value,
    group: personGroupInput.value,
    notes: personNotesInput.value,
    fav: personFavInput.checked,
    emg: personEmgInput.checked
  };

   if (updatedIndex === null) {
    // ADD
    personInfoContianer.push(personInfo);
  } else {
    // UPDATE
    personInfoContianer[updatedIndex] = personInfo;
    updatedIndex = null;
  }

  localStorage.setItem("personInfoStorage",JSON.stringify(personInfoContianer))
  console.log(personInfoContianer);
   saveToLocalStorage();
  displayContacts();
  clearContent();
  updateStats(); 
  updateFavAndEmgLists();
  

}
 // CREATCOL
 function creatCols(i) {
     var initials = personInfoContianer[i].name
    .split(" ")
    .map(word => word[0])
    .join("")
    .toUpperCase();
return`

<div class="contact-card">
        <div class="contact-header">
          <div class="avatar2">${initials}</div>

          <div class="contact-info">
            <h5>${personInfoContianer[i].name}</h5>
            <p><i class="fa-solid fa-phone"></i> ${personInfoContianer[i]. phoneNumber}</p>
            <p><i class="fa-solid fa-envelope"></i> ${personInfoContianer[i].emailAddress}</p>
            <p><i class="fa-solid fa-location-pin"></i> ${personInfoContianer[i].address}</p>
            <span class="badge">${personInfoContianer[i].group}</span>
          </div>
        </div>
        <i class="bi ${ personInfoContianer[i].fav ? 'bi-star-fill text-warning' : 'bi-star'} fs-4"
           onclick="toggleFav(${i})"></i>

           <i class="bi ${ personInfoContianer[i].emg ? 'bi-heart-fill text-danger' : 'bi-heart'} fs-4 ms-2"
           onclick="toggleEmg(${i})"></i>

           <i class="fa-solid fa-trash-can text-danger fs-4 ms-2"
             onclick="deleteContact(${i})"></i>

             <i class="fa-solid fa-pencil text-primary fs-4 ms-2"
             onclick="updateContact(${i})"></i>
            

        </div>
         </div>
`

 }


 // CLEAR
function clearContent() {

personNameInput.value = null;
personPhoneNumberInput.value = null;
personEmailInput.value = null;
personAddressInput.value = null;
personGroupInput.value = null;
personNotesInput.value = null;
personFavInput.checked = null;
personEmgInput.checked = null;

}


 // DISPLAY
 function displayContacts() {
  var cartona = "";

  for (var i = 0; i < personInfoContianer.length; i++) {

  
  
    cartona += creatCols(i)
      
   
  }


  document.getElementById("contactsContainer").innerHTML = cartona;

 var noContacts = document.getElementById("noContacts");

  if (personInfoContianer.length > 0) {
    noContacts.style.display = "none";
  } else {
    noContacts.style.display = "block";
  }


}

 // FAV
function toggleFav(index) {
  personInfoContianer[index].fav = !personInfoContianer[index].fav;
   saveToLocalStorage();
  displayContacts();
   updateStats(); 
   updateFavAndEmgLists();
}

 // EMG
function toggleEmg(index) {
  personInfoContianer[index].emg = !personInfoContianer[index].emg;
   saveToLocalStorage();
  displayContacts();
  updateStats(); 
  updateFavAndEmgLists();
}

 // UPDATESTATS
function updateStats() {
 
  document.getElementById("totalCount").textContent = personInfoContianer.length;

  const favCount = personInfoContianer.filter(person => person.fav).length;
  document.getElementById("favCount").textContent = favCount;

  const emgCount = personInfoContianer.filter(person => person.emg).length;
  document.getElementById("emgCount").textContent = emgCount;
}

 

 // UPDATE FAV && EMG
function updateFavAndEmgLists() {
  var favContainer = document.getElementById("favList");
  var emgContainer = document.getElementById("emgList");

  // Favorites 
  var favPeople = personInfoContianer.filter(person => person.fav);

  if (favPeople.length === 0) {
    favContainer.innerHTML = "No favorites yet";
  } else {
    favContainer.innerHTML = "";
    favPeople.forEach(person => {
      favContainer.innerHTML += `
        <div class="mb-2">
          <strong>${person.name}</strong><br>
          <span><i class="fa-solid fa-phone"></i>${person.phoneNumber}</span>
        </div>
      `;
    });
  }

  //  Emergency 
  var emgPeople = personInfoContianer.filter(person => person.emg);

  if (emgPeople.length === 0) {
    emgContainer.innerHTML = "No emergency contacts";
  } else {
    emgContainer.innerHTML = "";
    emgPeople.forEach(person => {
      emgContainer.innerHTML += `
        <div class="mb-2">
          <strong>${person.name}</strong><br>
          <span><i class="fa-solid fa-phone"></i> ${person.phoneNumber}</span>
        </div>
      `;
    });
  }
}
 // DELETE
function deleteContact(index) {
  personInfoContianer.splice(index, 1); 
   saveToLocalStorage();
  displayContacts();
  updateStats();
  updateFavAndEmgLists();
}

 // UPDATE
var updatedIndex = null;

function updateContact(index) {
  updatedIndex = index;

  personNameInput.value = personInfoContianer[index].name;
  personPhoneNumberInput.value = personInfoContianer[index].phoneNumber;
  personEmailInput.value = personInfoContianer[index].emailAddress;
  personAddressInput.value = personInfoContianer[index].address;
  personGroupInput.value = personInfoContianer[index].group;
  personNotesInput.value = personInfoContianer[index].notes;
  personFavInput.checked = personInfoContianer[index].fav;
  personEmgInput.checked = personInfoContianer[index].emg;

 
  var modal = new bootstrap.Modal(document.getElementById('addContactModal'));
  modal.show();
}

 // SEARCH
 function searchInfo() {
  var term = searchInput.value.toLowerCase();
  var cartona = "";

  for (var i = 0; i < personInfoContianer.length; i++) {
    if (personInfoContianer[i].name.toLowerCase().includes(term)) {
      cartona += creatCols(i);
    }
  }

  document.getElementById("contactsContainer").innerHTML = cartona;
}



 // VALIDATION

 function validateForm() {
  var isValid = true;

  // NAME
  if (personNameInput.value.trim() === "") {
    document.getElementById("nameError").classList.remove("d-none");
    isValid = false;
  } else {
    document.getElementById("nameError").classList.add("d-none");
  }

  // PHONE
  var phoneRegex = /^01[0-9]{9}$/;
  if (!phoneRegex.test(personPhoneNumberInput.value)) {
    document.getElementById("phoneError").classList.remove("d-none");
    isValid = false;
  } else {
    document.getElementById("phoneError").classList.add("d-none");
  }

  // EMAIL 
  if (personEmailInput.value !== "") {
    var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(personEmailInput.value)) {
      document.getElementById("emailError").classList.remove("d-none");
      isValid = false;
    } else {
      document.getElementById("emailError").classList.add("d-none");
    }
  } else {
    document.getElementById("emailError").classList.add("d-none");
  }

  return isValid;
}
   
  // CHANGE IMG 
var imageInput = document.getElementById("imageInput");
var avatarPreview = document.getElementById("avatarPreview");
var imageBase64 = null;

function chooseImage() {
  imageInput.click(); 
}

imageInput.addEventListener("change", function () {
  var file = imageInput.files[0];

  if (file) {
    var reader = new FileReader();
    reader.onload = function (e) {
      imageBase64 = e.target.result;
      avatarPreview.innerHTML = `<img src="${imageBase64}">`;
    };
    reader.readAsDataURL(file);
  }
});



// var personInfo = [
//   {
//     name: "Youmna Ali",
//     phone: "01030988727",
//     email: "youmnazwel@gmail.com",
//     address: "elmesala square",
//     group: "family",
//     fav: false
//   }
// ];
