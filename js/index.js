//  1
// var userName = window.prompt ("entar your name");
// var userAge = window.prompt ("entar your age");
// var birthYears = 2026 - Number(userAge);
// console.log("hello " +userName+ " you are " +userAge+ " years old and you were born around " +birthYears );


// 2
// var uesrCase = Number(window.prompt ("enter your case"));
// var userCaseUsd = uesrCase / 47.22 ;
// var userCaseEur = uesrCase / 54.35 ;
// var userCaseGBp = uesrCase / 61.95 ;
// console.log( uesrCase+ " EGP = " +userCaseUsd+ " USD , "  +userCaseEur+ " EUR , "  +userCaseGBp+ " GBP"   );


// 3
// var uesrNum = Number(window.prompt ("enter your num"));
// if(uesrNum % 2 === 0 ){
//     console.log(uesrNum +" is an even number ");
// }else{
//     console.log(uesrNum +" is an odd number ");
// }


// 4
// var hour = Number(window.prompt ("enter your hour")); 
// if(hour >= 0 && hour <= 11  ){
//    console.log(" Good morning");
// }else if(hour >= 12 && hour <= 17 ){
//     console.log("Good afternoon");
    
// }else if( hour >= 18 && hour <= 23 ){
// console.log("Good evening");
// }


// 5
// var scoreFirst = Number(window.prompt ("enter first subject score")); 
// var scoreSecond = Number(window.prompt ("enter second subject score")); 
// var scoreLast = Number(window.prompt ("enter last subject score")); 
// var averageScore = Number(scoreFirst + scoreSecond + scoreLast)
// if (averageScore >=50){
//     console.log("Averag: "+averageScore+ " status: pass" );   
// }else if(averageScore<50){
//     console.log("Averag: "+averageScore+ " status: Fail" );  
// }


// 6
// var num1 = Number(window.prompt ("enter num1")); 
// var num2= Number(window.prompt ("enter num2")); 
// var operator = window.prompt ("enter arithmetic operator [/  -  +  *]  "); 
// switch (operator){
//     case "+":
//      console.log(num1+num2);
//      break;
//      case "-":
//      console.log(num1-num2);
//      break;
//      case "*":
//      console.log(num1*num2);
//      break;
//      case "/":
//      console.log(num1/num2);
//      break;
//      default:
//         console.log("invalid operator");
//         break;
// }


// 7
// var num = Number(window.prompt ("enter your num")); 
// for(i=1 ; i<=10 ; i++){
// console.log(num*i);
// }


// 8
// for(i=2 ; i<=10 ; i+=2){
// console.log(i);
// }


// 9
// var num = Number(window.prompt ("enter your num")); 
// var factorial =1
// for(i=1 ; i<=5 ; i++){
//     factorial=factorial*i
//     console.log(factorial);
    
// }


// 10
// var n =0
// while(n*n<=50 ){ 
//     n++
// }
// console.log(n);
    

// 11
// var num1 = Number(window.prompt ("enter your num1")); 
// var num2 = Number(window.prompt ("enter your num2")); 
// num1 = num1+num2 
// // num1 10+5=15
// num2 = num1-num2
// // num2 15-10 =5
// num1 = num1 - num2
// // num1 = 15-5 =10

// console.log("after swapping :num1= " +num1+ " num2= " + num2);


// 12
// var age  = Number(window.prompt ("enter your age")); 
// var ticketAnswer = window.prompt ("Do you have a ticket?")
// var hasTicket = ticketAnswer ==='yes';
// if(age>=18 || hasTicket) {
//    console.log("Access granted "+(age>=18 || hasTicket));
    
// }


// 13
// var a  = Number(window.prompt ("enter your numA")); 
// var b  = Number(window.prompt ("enter your numB")); 
// var c  = Number(window.prompt ("enter your numC")); 
// if(a>b && a>c){
//     console.log(a);
// }else if(b>a && b>c){
//     console.log(b);
// }else{
//     console.log(c);
// }


// 14
// var hour  = Number(window.prompt ("enter your working hours"));
// var rate  = Number(window.prompt ("enter your rate"));
// if(hour<=40){
// regularPay = hour*rate;
//  overtimeHours = 0
// }else{
//     regularPay =40*rate;
//     overtimeHours = (hour-40)*rate*1.5
// }
// var total =regularPay+overtimeHours;
// console.log("regular: "+regularPay+", Overtime: " +overtimeHours+", Total: " +total );


// 15
// var weight  = Number(window.prompt ("enter your weight(kg)"));
// var height  = Number(window.prompt ("enter your height(m)"));

// var BMI = weight/(height*height)
// if(BMI<18.5){
//     console.log("BIM: " +BMI.toFixed(2)+ " - Underweight weight");
    
// }else if (BMI>=18.5 && BMI <=24.9){
// console.log("BIM: " +BMI.toFixed(2)+ " - normal weight");

// }else if(BMI>=25 && BMI <= 29.9){
//     console.log("BIM: " +BMI.toFixed(2)+ " - overweight weight");
    
// }else{
// console.log("BIM: " +BMI.toFixed(2)+ " - obese weight");
// }


// 16

// var amount  = Number(window.prompt ("enter your amount"));
// var tax = amount*0.10
//  var disco= amount*0.05
// var finalPrice = amount + tax - disco;
// if (amount>100){
//  disco= amount*0.05
// }else{
//     disco=0
// }
// console.log("Subtotal: $"+amount+" Tax: $" +tax+" Discount: $" +disco+ " Final: $" +finalPrice);



// 17
// var currentBalance =500
// var operation  = Number(window.prompt ("( choose operation 1:Balance, 2:Withdraw, 3:Deposit)"));
// var amount = Number(window.prompt("enter amount"))
// switch(operation){
//     case 1:
//     console.log("your Balance is:$ "+currentBalance);
//     break
//     case 2 :
//         currentBalance =currentBalance-amount
//         console.log("Withdraw$ "+amount+" new balance:$ " +currentBalance);
//         break
//         case 3: 
//         currentBalance =currentBalance+amount
//         console.log("Deposit$ "+amount+" new balance:$ " +currentBalance);
//         break
//         default:
//             console.log("invalid operation");
            
// }


// 18
// var nums
// for (nums=1 ; nums<=100 ;nums++){
// if( nums %3 === 0 && nums%5===0){
//     console.log("FizzBuzz");
    
// }else if (nums%3===0){
//     console.log("Fizz");
    
// }else if(nums%5===0){
//     console.log("Buzz");

// }else{
//     console.log(nums);
// }
// }

// 19
// var rows =Number(window.prompt("enter numbers of rows"));
// for(var i=1 ; i<=rows ; i++){
//     var stars ='';
//     for(var j =1 ; j<=i ; j++ ){
//         stars+="*";
//     }
// console.log(stars);

// }

// 20 

// var num =window.prompt("enter your number");
// var sum=0;
// for(i=0 ; i<num.length ; i++){
//     var digit =Number(num[i]);
//     sum+=digit
// }
// console.log("Sum of digits: " +sum);




































