const EMPform=document.getElementById("employeeForm");
const EMPname=document.getElementById("Name");
const EMPproject=document.getElementById("project");
const EMPemail=document.getElementById("Email");
const EMPsalary=document.getElementById("Salary");
const addbtn=document.getElementById("addbtn");
const updatebtn=document.getElementById("updatebtn");
const EMPcontainer=document.getElementById("EMPcontainer")

let EMParr=[]         //in memory data base

//===================================UPDATE()========================

function onupdate(){
    
}


//===================================EDIT()============================

function onedit(para){
    let EDIT_id=para.closest("tr").id;
    let EDIT_OBJ=EMParr.find(f => f.EMPid ==EDIT_id);
    EMPname.value=EDIT_OBJ.name;
    EMPproject.value=EDIT_OBJ.project;
    EMPemail.value=EDIT_OBJ.email;
    EMPsalary.value=EDIT_OBJ.salary
    
    EMPform.setAttribute("edit_id",EDIT_id);

    addbtn.classList.add("d-none");
    updatebtn.classList.remove("d-none")
}


//==================================READ()===============================
function createtr(ele){
      let result=``
      ele.forEach(element => {
        result +=`
         <tr>
                                <td>${EMParr.length}</td>
                                <td>${element.name}}</td>
                                <td>${element.project}</td>
                                <td>${element.email}</td>
                                <td>${element.salary}</td>
                                <td>
                                    <button class="btn btn-primary" onclick="onedit(this)">Edit</button>
                                </td>
                                <td>
                                    <button class="btn btn-warning" onclick="onupdate(this)">Delete</button>
                                </td>

                            </tr>`
        
      });  
      EMPcontainer.innerHTML=result;
}
createtr(EMParr)

//==================================CREATE()==============================

function onadd(ele){
       ele.preventDefault();
       let EMP_obj={
        name:EMPname.value,
        project:EMPproject.value,
        email:EMPemail.value,
        salary:EMPsalary.value,
        EMPid:Date.now()
       }
       EMParr.push(EMP_obj)
       EMPform.reset()
       let tr=document.createElement("tr");
       tr.id=EMP_obj.EMPid

       tr.innerHTML=`
       <tr>
                                <td>${EMParr.length}</td>
                                <td>${EMP_obj.name}</td>
                                <td>${EMP_obj.project}</td>
                                <td>${EMP_obj.email}</td>
                                <td>${EMP_obj.salary}</td>
                                 <td>
                                    <button class="btn btn-primary"  onclick="onedit(this)">Edit</button>
                                </td>
                                <td>
                                    <button class="btn btn-warning"  onclick="onupdate(this)">Delete</button>
                                </td>

                            </tr>`
    EMPcontainer.append(tr)

}


updatebtn.addEventListener("button",onupdate)
EMPform.addEventListener("submit",onadd)