var dob= prompt("Enter your date of birth(DD/MM/YYYY): ")


var date = moment(dob, "DDMMYYYY").fromNow();
console.log(date) 