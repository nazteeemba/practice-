let age = 101;

if (age == 100){
    console.log('you are too OLD to enter this site');
}
else if (age == 0){
    console.log("you cant't enter. you were just born.");     
}
else if (age >= 18){
    console.log("you are old enough to enter this site.");
}
else if (age < 0){
    console.log("your age can't be below 0.");
}
else{
    console.log("you must be 18+ to enter this site")
}
