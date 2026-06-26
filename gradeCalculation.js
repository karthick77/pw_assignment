function studentMarks(marks) {
    let totalMarks = marks;
    switch (true) {
        case totalMarks >= 90:
            return console.log(`The student has scored ${totalMarks} marks and got A grade`);
        case totalMarks >= 70 && totalMarks < 90:
            return console.log(`The student has scored ${totalMarks} marks and got B grade`);
        case totalMarks >= 60 && totalMarks < 70:
            return console.log(`The student has scored ${totalMarks} marks and got C grade`);
        default:
            return console.log(`The student has scored ${totalMarks} marks and got D grade`);
    }
}

studentMarks(95); 
studentMarks(50);
studentMarks(75);   
studentMarks(30);   
studentMarks(65);

 
