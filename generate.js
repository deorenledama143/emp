function generateCertificate() {
  let name = document.getElementById('employeeName').value;
  let position = document.getElementById('position').value;
  let department = document.getElementById('department').value;
  let dateHired = document.getElementById('dateHired').value;
  let dateResign = document.getElementById('dateResigned').value;
  let hrManager = document.getElementById('hrManager').value;
  if(name == "" || position == "" || department == "" || hrManager == ""){
    alert("Please fill all the fields");
    return;
  }
  if (!dateHired) {
    alert("Please select a valid date hired.");
    return;
  }

  let formattedDate = dateHired;
  let certDiv = document.getElementById('certificateOutput');
  let certificateText = ``;

  
  if (dateHired && !dateResign) {
    certificateText = `
    <h1 style="text-align:center; font-size:40px; margin-bottom: 80px;"><b>Certificate of Employment</b></h1>
    <p style="padding-left:30px; padding-right: 30px;">
        This is to certify that <b><u>${name}</u></b> has been employed with our company as 
        <b><u>${position}</u></b> in the <b>${department}</b> department from 
        <b><u>${formattedDate}</u></b> and is currently employed with us.
    </p>
    <p style="margin-bottom: 2px;">
        This certification is issued upon the request of ${name} for whatever legal purpose it may serve.
    </p>
    <br><br><br><br>
    <b><u>${hrManager}</u></b><br>
      HR Manager
    `;
  } else if (dateHired && dateResign) {
    certificateText = `
      <h1 style="text-align:center; font-size:40px; margin-bottom: 80px;"><b>Certificate of Employment</b></h1>
      <p style="padding-left:30px; padding-right: 30px;">
        This is to certify that <b><u>${name}</u></b> has been employed with our company as 
        <b><u>${position}</u></b> in the <b>${department}</b> department from 
        <b><u>${formattedDate}</u></b> to <b><u>${dateResign}</u></b>.
      </p>
      <p style="margin-bottom: 2px;">
        This certification is issued upon the request of ${name} for whatever legal purpose it may serve.
      </p>
      <br><br><br><br>
      <b><u>${hrManager}</u></b><br>
      HR Manager
    `;
  }

  document.getElementById('inputForm').style.display = 'none';
  certDiv.innerHTML = certificateText;
  certDiv.style.display = 'block';
}
