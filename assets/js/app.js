const studform=document.getElementById("studform");
const Name=document.getElementById("NAME");
const Course=document.getElementById("COURSE");
const Contact=document.getElementById("CONTACT");
const Email=document.getElementById("Email");
const addbtn=document.getElementById("addbtn");
const updatebtn=document.getElementById("updatebtn");
const Studcontainer=document.getElementById("studcontainer");

let studArr=[{name:"sk noman",course:"BCA",contact:987354,email:"sk@gmail.com",studId:1234}]    //in memory database

//==================================DELETE()=================

function onDelete(ele){
    let DELETE_ID=ele.closest("tr").id;
    let getconfirmation=confirm("Do you want to delete")
    if(getconfirmation){
        let DELETE_OBJ=studArr.findIndex(f => f.studId == DELETE_ID);
    studArr.splice(DELETE_OBJ,1);
    let tr=document.getElementById(DELETE_ID);
    tr.remove();
    }
}


//=================================UPDATE()===================

function onupdate(){
    let UPDATE_ID=studform.getAttribute("edit_id");
    let UPDATE_OBJ={
        name:Name.value,
        course:Course.value,
        contact:Contact.value,
        email:Email.value,
        studId:UPDATE_ID
    }   
    let getindex=studArr.findIndex(f => f.studId == UPDATE_ID);
    studArr[getindex]=UPDATE_OBJ 
    createtr(studArr)   /// create tr function 
    studform.reset();

    addbtn.classList.remove("d-none");
    updatebtn.classList.add("d-none")
}

//==================================EDIT()=====================

function onEdit(para){
    let EDIT_ID=para.closest("tr").id;
    let EDIT_OBJ=studArr.find(f => f.studId == EDIT_ID);

    // patching values in from control
    Name.value=EDIT_OBJ.name
    Course.value=EDIT_OBJ.course
    Contact.value=EDIT_OBJ.contact
    Email.value=EDIT_OBJ.email

    //setting attribute on form to acces in update function 
    studform.setAttribute("edit_id",EDIT_ID)

    //change buttons 
    addbtn.classList.add("d-none");
    updatebtn.classList.remove("d-none");

}

//==================================READ()======================

function createtr(ele){
     let result=``
     ele.forEach(element => {
        result +=`
        <tr id='${element.studId}'>
								<td>${element.name}</td>
								<td>${element.course}</td>
								<td>${element.contact}</td>
								<td>${element.email}</td>
								<td>
									<button class="btn btn-primary" onclick="onEdit(this)" id="editbtn">Edit</button>
								</td>
								<td>
									<button class="btn btn-warning" onclick="onDelete(this)" id="deletebtn">Delete</button>
								</td>
							</tr>`
        
     });
     Studcontainer.innerHTML=result
}
createtr(studArr);


//==================================CREATE()====================

function onstudadd(ele){
    ele.preventDefault();
    let STUD_OBJ={
        name:Name.value,
        course:Course.value,
        contact:Contact.value,
        email:Email.value,
        studId:Date.now()
    }
    // console.log(STUD_OBJ);
    studArr.push(STUD_OBJ);
    studform.reset();

    let tr=document.createElement("tr");
    tr.id=STUD_OBJ.studId  
    tr.innerHTML=`
    <tr>
								<td>${STUD_OBJ.name}</td>
								<td>${STUD_OBJ.course}</td>
								<td>${STUD_OBJ.course}</td>
								<td>${STUD_OBJ.email}</td>
								<td>
									<button class="btn btn-primary"  onclick="onEdit(this)" id="editbtn">Edit</button>									
								</td>
								<td>
									<button class="btn btn-warning" onclick="onDelete(this)" id="deletebtn">Delete</button>
								</td>
							</tr>`
Studcontainer.append(tr)    
    
}





updatebtn.addEventListener("click",onupdate)
studform.addEventListener("submit",onstudadd)