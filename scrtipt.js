const addName = document.getElementById('addName')
const addNum = document.getElementById('addNum')
const addGmail = document.getElementById('addGmail')
const adjustName = document.getElementById('adjustName')
const adjustnewName = document.getElementById('adjustnewName')
const adjustNum = document.getElementById('adjustNum')
const adjustGmail = document.getElementById('adjustGmail')
const removeName = document.getElementById('removeName')
const addbtn = document.getElementById('addbtn')
const adjustbtn = document.getElementById('adjustbtn')
const removebtn = document.getElementById('removebtn')

addbtn.addEventListener("click", () => {
  localStorage.setItem(addName.value, `${addName.value}, ${addNum.value}, ${addNum.value}, ${addGmail.value}`)
});

adjustbtn.addEventListener("click", () => {
  if (localStorage.getItem(adjustName.value) !== null) {
    localStorage.setItem(
      adjustName.value,
      `${adjustnewName.value}, ${adjustNum.value}, ${adjustGmail.value}`
    );

    alert("Contact updated!");
  } else {
    alert("Contact not found!");
  }
});

removebtn.addEventListener("click", () => {
  if (localStorage.getItem(removeName.value) !== null) {
    localStorage.removeItem(removeName.value);

    alert("Contact removed!");
  } else {
    alert("Contact not found!");
  }
});
