const newBtn = document.querySelector("#newBtn")
const formDiv = document.querySelector("#form")
const form = document.querySelector("form")
const close= document.querySelector(".close")
const students = document.querySelector(".students")
const confirm = document.querySelector(".confirm")
const yesBtn = document.querySelector(".yesBtn")
const noBtn = document.querySelector(".noBtn")

let updateIndex = null;

const stundentInfo = JSON.parse(localStorage.getItem("students")) || [];

// const stundentInfo = [
//   {
//     collageName: "ABC Engineering College",
//     image: "https://picsum.photos/200/200?1",
//     address: "Ahmedabad, Gujarat",
//     studentName: "Rahul Patel",
//     contact: "9876543210",
//     dOb: "2002-05-15",
//     email: "rahul@example.com"
//   },
//   {
//     collageName: "XYZ University",
//     image: "https://picsum.photos/200/200?2",
//     address: "Surat, Gujarat",
//     studentName: "Priya Shah",
//     contact: "9876543211",
//     dOb: "2001-08-22",
//     email: "priya@example.com"
//   },
//   // {
//   //   collageName: "Tech Institute",
//   //   image: "https://picsum.photos/200/200?3",
//   //   address: "Vadodara, Gujarat",
//   //   studentName: "Amit Kumar",
//   //   contact: "9876543212",
//   //   dOb: "2003-01-10",
//   //   email: "amit@example.com"
//   // },
//   // {
//   //   collageName: "National College",
//   //   image: "https://picsum.photos/200/200?4",
//   //   address: "Rajkot, Gujarat",
//   //   studentName: "Sneha Joshi",
//   //   contact: "9876543213",
//   //   dOb: "2002-11-05",
//   //   email: "sneha@example.com"
//   // }
// ];


newBtn.addEventListener("click",()=>{
    formDiv.style.display = "flex"
})
close.addEventListener("click",()=>{
    formDiv.style.display = "none"
})

let ui = () => {
  students.innerHTML = "";
  stundentInfo.forEach((elem, index) => {
    students.innerHTML += `   <div class="student-cards">
              <div class="part-1">
                <h2>${elem.collageName}"</h3>
                <img src="${elem.image}" alt="">
            </div>
            
            <div class="part-2">
                <h4>Student Name : ${elem.studentName} </h4>
                <h4 id="address">Address: ${elem.address}</h4>
                <h4>Phone : ${elem.contact}</h4>
                <h4>Date Of Birth : ${elem.dOb}</h4>
                <h4>Email : ${elem.email}</h4>
            </div>

            <div class="part-3">
                <button onclick="updateId('${elem.studentName}')" class="btn1">Update</button>
                <button onclick="deleteId(${index})" class="btn2">Delete</button>                
            </div>
            
            </div> `;
  });
};

ui();


form.addEventListener("submit",(event)=>{

    event.preventDefault() 
    
  let collageName = event.target[0].value;
  let image = event.target[1].value;
  let studentName = event.target[2].value;
  let address = event.target[3].value;
  let contact = event.target[4].value;
  let dOb = event.target[5].value;
  let email = event.target[6].value;


   if (
    collageName.trim() === "" ||
    image.trim() === "" ||
    studentName.trim() === "" ||
    address === "" ||
    contact === ""  ||
    dOb === "" ||
    email === ""
  ) {
    alert("please fill all the fields");
    return;
  }


  let obj= {
    collageName,
    image,
    address,
    studentName,
    contact,
    dOb,
    email
  }

   if (updateIndex !== null) {
    stundentInfo[updateIndex] = obj;
    updateIndex = null;
    localStorage.setItem("students", JSON.stringify(stundentInfo));
  } else {
    stundentInfo.push(obj)
    localStorage.setItem("students", JSON.stringify(stundentInfo));
  }

  ui()

form.reset()

 formDiv.style.display = "none";
})


const updateId = (name) => {
  formDiv.style.display = "flex";
  let student = stundentInfo.find((elem) => elem.studentName === name);
  updateIndex = stundentInfo.findIndex((elem) => elem.studentName === name);

  form[0].value = student.collageName;
  form[1].value = student.image;
  form[2].value = student.address;
  form[3].value = student.studentName;
  form[4].value = student.contact;
  form[5].value = student.dOb;
  form[6].value = student.email;
};


const deleteId = (index) => {
  confirm.style.display = "flex"
};


yesBtn.addEventListener("click",(index)=>{
  stundentInfo.splice(index, 1)
  confirm.style.display = "none"
  localStorage.setItem("students", JSON.stringify(stundentInfo));
  ui(); 
})
noBtn.addEventListener("click",()=>{
  confirm.style.display = "none"
})
