let Physics = 60;
let Maths = 65;
let Computer = 72;

const totalSubjects = 3;
 const maxMarks = 75 * totalSubjects;

 let obtainedMarks = Physics + Maths + Computer 
 
  let percentage = (obtainedMarks / maxMarks) * 100;

  let grade;

  percentage>=80 && percentage <=100
  ?grade = ("A+")
  :percentage>=70 && percentage<=80
   ?grade = ("A")
   :percentage>=60 && percentage<=70
   ?grade = ("B")
   :grade = ("Fail")


   document.write(`
  <div class="marksheet">
    <h2 class="title">Marksheet</h2>

    <p class="subject"><b>Physics:</b> ${Physics}</p>
    <p class="subject"><b>Maths:</b> ${Maths}</p>
    <p class="subject"><b>Computer:</b> ${Computer}</p>

    <hr>

    <p class="result"><b>Total Marks:</b> ${maxMarks}</p>
    <p class="result"><b>Obtained Marks:</b> ${obtainedMarks}</p>
    <p class="result"><b>Percentage:</b> ${percentage.toFixed(2)}%</p>
    <p class="grade ${grade.toLowerCase()}"><b>Grade:</b> ${grade}</p>
  </div>
`);
