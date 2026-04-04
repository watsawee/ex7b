function checkSID() {
  let sid = (document.getElementById("sid").value).trim();
  const regex = /^[0-9]{10}$/;
  return regex.test(sid);
}
function checkCandiNo() {
  let candi = (document.getElementById("candi").value).trim();
  let num = parseInt(candi);

  if (isNaN(num) || num < 1 || num > 10) {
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