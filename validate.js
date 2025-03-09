const isNum = val => /^\d+$/.test(val);

function checkSID() {
  let sid = document.getElementById("sid").value.trim();
  return sid.length === 10 && isNum(sid);
}

function checkCandiNo() {
	let candi = document.getElementById("candi").value.trim();
	if (!isNum(candi) || candi < 1 || candi > 10) {
	  return true;
	}
	return false;
  }

function validateForm(){
	if(!checkSID()){
	  alert("Invalid value for Student ID!");
	  document.getElementById("sid").focus();
	  return false;
	}else{
		if(checkCandiNo()){
			alert("Invalid value for candidate No!!");
			document.getElementById("candi").focus();
			return false;
		  }else{
			  alert("Your input data passes validation!!");
			  return true;
		  }
	}
}