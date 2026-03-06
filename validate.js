function checkSID() {
    let sid = document.getElementById("sid").value.trim();
  
    let sidRegEx = /^[0-9]{10}$/;
    if (sidRegEx.test(sid)) {
        return true;
    } else {
        return false;
    }
}

function checkCandiNo() {
    let candi = document.getElementById("candi").value.trim();
    let candiNum = parseInt(candi);
  
    if (!isNaN(candiNum) && candiNum >= 1 && candiNum <= 10) {
        return true;
    } else {
        return false;
    }
}

function validateForm(){
    if(!checkSID()){
        alert("Student ID must be composed of 10 numbers (0-9) only."); [cite: 37]
        document.getElementById("sid").focus();
        return false;
    } else {
        if(!checkCandiNo()){
            alert("Candidate No. must be a number between 1 and 10."); [cite: 42]
            document.getElementById("candi").focus();
            return false;
        } else {
            alert("Your input data passes validation!!");
            return true;
        }
    }
}