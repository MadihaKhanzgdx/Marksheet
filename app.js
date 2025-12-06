let RollNumber = 168567;
let Physics = 60;
let Maths = 65;
let Computer = 72          ;

const totalSubjects = 3;
 const maxMarks = 75 * totalSubjects;

 let obtainedMarks = Physics + Maths + Computer 
 
  let percentage = (obtainedMarks / maxMarks) * 100;

  let grade;

  percentage>=80 && percentage <=100 ?grade = ("A+") :percentage>=70 && percentage<=80 ?grade = ("A") :percentage>=60 && percentage<=70 ?grade = ("B") :grade = ("Fail")


   document.write(`
  <div class="marksheet">
    <h1  class="title"> <b>Marksheet </b></h1>

    <p  style="padding: 15px;" class="subject"><b>RollNumber: ${RollNumber}</b></p>
    <p  style="padding: 15px;" class="subject"><b>Physics: ${Physics}</b></p>
    <p  style="padding: 15px;" class="subject"><b>Maths: ${Maths}</b></p>
    <p  style="padding: 15px;" class="subject"><b>Computer: ${Computer}</b></p>

    <hr>

    <p  style="padding: 15px;" class="result"><b>Total Marks: ${maxMarks}</b></p>
    <p  style="padding: 15px;" class="result"><b>Obtained Marks:${obtainedMarks}</b> </p>
    <p  style="padding: 15px;" class="result"><b>Percentage: ${percentage.toFixed(2)}%</b></p>
    <p  style="padding: 15px;" class="grade ${grade.toLowerCase()}"><b>Grade: ${grade}</b></p>
  </div>
`);
