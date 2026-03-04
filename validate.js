function checkSID() {
  let sid = (document.getElementById("sid").value).trim();
  const regex = /^[0-9]{10}$/;
  return regex.test(sid);
}

function checkCandiNo() {
  let candi = (document.getElementById("candi").value).trim();
  const regex = /^(10|[1-9])$/;
  return regex.test(candi);
}

function validateForm(){
	if(!checkSID()){
	  alert("Invalid value for Student ID!");
	  document.getElementById("sid").focus();
	  return false;
	}else{
		if(!checkCandiNo()){
		  alert("Invalid value for Candidate No!!");
		  document.getElementById("candi").focus();
		  return false;
		}else{
			alert("Your input data passes validation!!");
			return true;
		}
	}
}