function checkSID() {
  let sid = (document.getElementById("sid").value).trim();
  if (sid.length == 10 && !isNaN(sid)) {
    return true;
  } else {
    return false;
  }
}

function checkFirstName() {
  let fname = (document.getElementById("fname").value).trim();
  if (fname.length > 0) {
    return true;
  } else {
    return false;
  }
}

function checkLastName() {
  let lname = (document.getElementById("lname").value).trim();
  if (lname.length > 0) {
    return true;
  } else {
    return false;
  }
}

function checkCandiNo() {
  let candi = (document.getElementById("candi").value).trim();
  if (isNaN(candi) || candi < 1 || candi > 10 || candi == "") {
    return false;
  } else {
    return true;
  }
}

function validateForm(){
	if(!checkSID()){
	  alert("Invalid value for Student ID!");
	  document.getElementById("sid").focus();
	  return false;
	} else {
		if(!checkFirstName()){
		  alert("First Name is required!");
		  document.getElementById("fname").focus();
		  return false;
		} else {
			if(!checkLastName()){
			  alert("Last Name is required!");
			  document.getElementById("lname").focus();
			  return false;
			} else {
				if(!checkCandiNo()){
				  alert("Invalid value for Candidate No!!");
				  document.getElementById("candi").focus();
				  return false;
				} else {
					alert("Your input data passes validation!!");
					return true;
				}
			}
		}
	}
}