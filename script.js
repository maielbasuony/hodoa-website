/*let first_name=prompt('enter your first name, please');
document.write(`hello ${first_name}`);
let age=prompt('what is your age?');
document.write(' your are ' + age)*/

/*let num1=parseInt(prompt('enter your first number'));
document.write(`your first number is${num1}`);
let num2=parseFloat(prompt('enter your second number'));
document.writeln(` your second number is${num2}`);
document.writeln('the total of sumition is '+  (num1 +  num2))
document.write(`the total of sumition is ${ num1 + num2}`)

document.write("First line<br>");
document.writeln("Second line");
document.write("Third line<br>");*/


//let formbtn=document.getElementById('formbtn')
//formbtn.addEventListener('click',() =>{
   // alert('تم الارسال بنجاح 🎉 ,هنرد عليك في اقرب وقت')
//});
if(window.location.pathname.includes('home.html')){
    let sidebarbtn=document.getElementById('open_btn');
    let sidebar=document.getElementById('side_bar');
        sidebarbtn.addEventListener('click' , () =>{

          if(sidebar.style.display === 'flex'){
             sidebar.style.display ='none'
          }else{
            sidebar.style.display = 'flex'
          }
        })
    let sidebarbtn2=document.getElementById('blogs_btn');
    let secondsidebar=document.getElementById('second_dropdown');
        sidebarbtn2.addEventListener('click', () => {
          if(secondsidebar.style.display === 'block'){
              secondsidebar.style.display ='none'
          }else{
              secondsidebar.style.display ='block'
          }

          sidebarbtn2.classList.toggle('rotated')
          sidebar.classList.toggle('moved')
        })
    let darkmoodbtn=document.getElementById('dark_mood');
    let body=document.body
    let savedmood=localStorage.getItem('mood')
           if(savedmood === 'dark'){
             body.classList.add('dark')
             darkmoodbtn.innerText='🌙'
           }
           else{
            darkmoodbtn.innerText='☀️'
           }
        darkmoodbtn.addEventListener('click', () =>{
            body.classList.toggle('dark')
        if(document.body.classList.contains('dark')){
            localStorage.setItem('mood','dark')
            darkmoodbtn.innerText='🌙'
        }else{
            localStorage.setItem('mood','default')
            darkmoodbtn.innerText='☀️'
        }
        })
        
    }
    



if(window.location.pathname.includes('blogs.html')){
    let input=document.getElementById('search');
    let inputtext=input.value;

   let sidebarbtn=document.getElementById('open_btn');
    let sidebar=document.getElementById('side_bar');
        sidebarbtn.addEventListener('click' , () =>{

          if(sidebar.style.display === 'flex'){
             sidebar.style.display ='none'
          }else{
            sidebar.style.display = 'flex'
          }
        })
    let sidebarbtn2=document.getElementById('blogs_btn');
    let secondsidebar=document.getElementById('second_dropdown');
        sidebarbtn2.addEventListener('click', () => {
          if(secondsidebar.style.display === 'block'){
              secondsidebar.style.display ='none'
          }else{
              secondsidebar.style.display ='block'
          }

          sidebarbtn2.classList.toggle('rotated')
          sidebar.classList.toggle('moved')
        })
       let darkmoodbtn=document.getElementById('dark_mood');
    let body=document.body
    let savedmood=localStorage.getItem('mood')
           if(savedmood === 'dark'){
             body.classList.add('dark')
             darkmoodbtn.innerText='🌙'
           }
           else{
            darkmoodbtn.innerText='☀️'
           }
        darkmoodbtn.addEventListener('click', () =>{
            body.classList.toggle('dark')
        if(document.body.classList.contains('dark')){
            localStorage.setItem('mood','dark')
            darkmoodbtn.innerText='🌙'
        }else{
            localStorage.setItem('mood','default')
            darkmoodbtn.innerText='☀️'
        }
        })
    }
    
    



if(window.location.pathname.includes('contactus.html')){
   let myform=document.getElementById('myform')
   if(myform){
    myform.addEventListener('submit',() =>{
    alert('تم الارسال بنجاح 🎉 ,هنرد عليك في اقرب وقت')
        })
    }
   let sidebarbtn=document.getElementById('open_btn');
    let sidebar=document.getElementById('side_bar');
        sidebarbtn.addEventListener('click' , () =>{

          if(sidebar.style.display === 'flex'){
             sidebar.style.display ='none'
          }else{
            sidebar.style.display = 'flex'
          }
        })
    let sidebarbtn2=document.getElementById('blogs_btn');
    let secondsidebar=document.getElementById('second_dropdown');
        sidebarbtn2.addEventListener('click', () => {
          if(secondsidebar.style.display === 'block'){
              secondsidebar.style.display ='none'
          }else{
              secondsidebar.style.display ='block'
          }

          sidebarbtn2.classList.toggle('rotated')
          sidebar.classList.toggle('moved')
        })
        let darkmoodbtn=document.getElementById('dark_mood');
    let body=document.body
    let savedmood=localStorage.getItem('mood')
           if(savedmood === 'dark'){
             body.classList.add('dark')
             darkmoodbtn.innerText='🌙'
           }
           else{
            darkmoodbtn.innerText='☀️'
           }
        darkmoodbtn.addEventListener('click', () =>{
            body.classList.toggle('dark')
        if(document.body.classList.contains('dark')){
            localStorage.setItem('mood','dark')
            darkmoodbtn.innerText='🌙'
        }else{
            localStorage.setItem('mood','default')
            darkmoodbtn.innerText='☀️'
        }
        })

}

//

//form.addEventListener('submit',(e) =>{
    //e.preventDefault();

    //Swal.fire({
       // title:'تم الإرسال بنجاح 🎉',
       // text:'هنرد عليك في أقرب وقت.',
       // icon:'success' ,
       // confirmButtonText:'تمام',

    //})
//})
if(window.location.pathname.includes('supportservices.html')){
    let text=document.getElementById('breath');
    let button=document.getElementById('breath_btn');
    let circle=document.getElementsByClassName('breath_exercies')[0];

    if(button){ 
        button.addEventListener('click',()=>{
        alert('سنبدأ الان التمرين🎉 ,هذا التمرين يساعدك علي تقليل التوتر والقلق ,يمكنك تكراره كما تشاء✨, ');
        circle.style.animation='breath 19s ease-in-out 1s' ;
        text.textContent='خذ شهيق… 🫁'
        setTimeout(()=>  text.textContent= 'احبس النفس...', 4000 );
        setTimeout(()=>  text.textContent= 'زفير... 😮‍💨' ,11000 )
        })
    }
    circle.addEventListener('animationend',()=>{
        circle.style.animation='none';
        text.textContent='i hope you find it useful';
       
    });
    let sidebarbtn=document.getElementById('open_btn');
    let sidebar=document.getElementById('side_bar');
        sidebarbtn.addEventListener('click' , () =>{

          if(sidebar.style.display === 'flex'){
             sidebar.style.display ='none'
          }else{
            sidebar.style.display = 'flex'
          }
        })
    let sidebarbtn2=document.getElementById('blogs_btn');
    let secondsidebar=document.getElementById('second_dropdown');
        sidebarbtn2.addEventListener('click', () => {
          if(secondsidebar.style.display === 'block'){
              secondsidebar.style.display ='none'
          }else{
              secondsidebar.style.display ='block'
          }

          sidebarbtn2.classList.toggle('rotated')
          sidebar.classList.toggle('moved')
        })
         let darkmoodbtn=document.getElementById('dark_mood');
    let body=document.body
    let savedmood=localStorage.getItem('mood')
           if(savedmood === 'dark'){
             body.classList.add('dark')
             darkmoodbtn.innerText='🌙'
           }
           else{
            darkmoodbtn.innerText='☀️'
           }
        darkmoodbtn.addEventListener('click', () =>{
            body.classList.toggle('dark')
        if(document.body.classList.contains('dark')){
            localStorage.setItem('mood','dark')
            darkmoodbtn.innerText='🌙'
        }else{
            localStorage.setItem('mood','default')
            darkmoodbtn.innerText='☀️'
        }
        })
}


if(window.location.pathname.includes('aboutus.html')){
    let sidebarbtn=document.getElementById('open_btn');
    let sidebar=document.getElementById('side_bar');
        sidebarbtn.addEventListener('click' , () =>{

          if(sidebar.style.display === 'flex'){
             sidebar.style.display ='none'
          }else{
            sidebar.style.display = 'flex'
          }
        })
    let sidebarbtn2=document.getElementById('blogs_btn');
    let secondsidebar=document.getElementById('second_dropdown');
        sidebarbtn2.addEventListener('click', () => {
          if(secondsidebar.style.display === 'block'){
              secondsidebar.style.display ='none'
          }else{
              secondsidebar.style.display ='block'
          }

          sidebarbtn2.classList.toggle('rotated')
          sidebar.classList.toggle('moved')
        })
         let darkmoodbtn=document.getElementById('dark_mood');
    let body=document.body
    let savedmood=localStorage.getItem('mood')
           if(savedmood === 'dark'){
             body.classList.add('dark')
             darkmoodbtn.innerText='🌙'
           }
           else{
            darkmoodbtn.innerText='☀️'
           }
        darkmoodbtn.addEventListener('click', () =>{
            body.classList.toggle('dark')
        if(document.body.classList.contains('dark')){
            localStorage.setItem('mood','dark')
            darkmoodbtn.innerText='🌙'
        }else{
            localStorage.setItem('mood','default')
            darkmoodbtn.innerText='☀️'
        }
        })
}




if(window.location.pathname.includes('n.html')){
    /*let name=prompt('what is your name?');
    document.write( 'hello ' + name);

    let numbers=[10,20,30,40];
    console.log(numbers.length-1);
    console.log(numbers[3]);

    
    let age=prompt('what is your age?')
    if(age >= 18){
        console.log('مسموح بالدخول')
    }
    else{
         console.log('ممنوع الدخول')
    }*/

    /*let sum=0;    
    let nums=[1,2,3,4,5];
    for(let i=0 ; i<nums.length ; i++ ){
        console.log(nums[i]);
        sum +=nums[i];

    }
    console.log(sum)

    function maxNumber(arr){
        return Math.max(...arr)
    }

    let ages=[1,2,5,8,10,100,58,56,90,99]
     console.log(maxNumber(ages))

     function reversestring(word){
        return word.split('').reverse().join('')
     }

     let vocab='hello';
     console.log(reversestring(vocab))*/

    /* let age=Number(prompt('enter your age, please'));
     if(age <= 13){
        console.log('kid');
     }
     else if(age > 13 && age <= 19){
        console.log('teen');
     }
     else if(age > 19 && age < 60){
        console.log('adult');
     }
     else{
        console.log('old')
     }

     let day=prompt('enter a day, please')
     switch(day){
        case 'monday':
            console.log('start of the week');
            break;
        case 'wednesday':
            console.log('middle of the week');
            break;
        case 'friday' :
            console.log('end of the week');
            break;
        default :
            console.log('it is just a normal day') 
     }


    for(let i=0 ; i <= 20 ; i+=1){

        if(i%2 ===0){
        console.log(i + ' it an even number')
        }
        else{
            console.log(i +' it is an odd number')
        }
    }

    console.log('________________________________________')

    let v=10
    while(v > 0 ){
       
        console.log(v)
         v--;
    }
    console.log('the count is done')
        
   /* let numb;
    do{
        numb=Number(prompt('enter a number grater than 100, please'));
        if(numb > 100){
            console.log('acceptable')
        }
    }
    while(numb <= 100)*/
      //console.log('_____________________________________')

    /*let answer=prompt('if you agree with our rules, please write (yes or y) if you dont,  write (no)').toLowerCase();
    if(answer === 'yes'  || answer === 'y'){
        console.log('you agreed, welcome in our website')
    }
    else if(answer === 'no'){
        console.log(' you didn`t agree')
    }
    else{
        console.log('you have to write the secific words that we have told you')
    }*/

    /*let day=Number(prompt('enter a number refers to the weekdays such as 1 refers to saturday , 2 refers to sunday. please, make the number between 1 and 7'));
        switch(day){
        case 1 :
        case 2 :
        case 3 :
        case 4 :
        case 5 :
            console.log('it is a weekday');
            break;

        case 6 :
        case 7 :
            console.log('it is the weekend');
            break;

        default :
            console.log('invalid value, please enter a valid value like we told you ')
        }
       let pass;
        do{
            pass=Number(prompt('enter your password, please'))
            if (pass != 1234){
               alert('the password is wrong. try again')
            }
        }while(pass != 1234)*/

        /*function myname(){
            console.log('mai')
        }

        myname()

        let num1=Number(prompt('enter your first number, please : '))
        let num2=Number(prompt('enter your second number, please : '))
        let operation=prompt('witch operation do you need?')

        function claculate(num1,num2,num3){
            if (operation === 'subtract' || operation === '-'){
                return num1-num2
            }
            else if (operation === 'sum' || operation === '+' ||operation === 'add'){
                return num1+num2
            }
            else if (operation === 'multiply' || operation === '*' ){
                return num1*num2
            }
            else if (operation === 'divide' || operation === '/' ){
                return num1/num2
            }
            else if (operation === 'mod' || operation === '%' ){
                return num1%num2
            }
            else {
                return 'invalid values '
            }
        }
        let result=claculate(num1,num2,operation)
        console.log(result)*/

       /* let number=prompt('enter a number, please');
            function square(num){
                return num*num;
            }
            console.log(square(number))

        let name=prompt('enter your name, please..');
            function greet(name='user'){
                if(!name){
                    name='user'
                }
                return `Hello ${name}`;
            }
            let myname=greet(name)
            console.log(myname)

            let num=prompt('enter the first number or more')
            let numb=prompt('enter the second number or more')
            
                function maxnum(num1, num2){
                    return Math.max(num1,num2)
                }
  
                 console.log(maxnum(num,numb))*/


       /* for(let i = 1 ; i <= 10 ; i++){
            console.log(i)
        }
 
        console.log('______________________________')

        let n=5;
        while(n>=1){
            console.log(n)
            n--
        }
           for(let n =5 ; n >= 1 ; n--){
            console.log(n)
        }
     

        let sum=0;
        for(let s=1 ; s<=100; s++){
            sum +=s;
            
        }
        console.log(`the result is ${sum}`)*/

       /* let num=Number(prompt('enter a number, please'));
            if(num > 0){
                console.log('it is positive')
            }
            else if(num < 0){
                console.log('it is negative')
            }
            else{
                console.log('it is a zero')
            }


            let age=Number(prompt('enter your age, please'));
            if(age >= 18 ){
                console.log('you are allowed to vote')
            }
            else{
                console.log('you are not allowed to vote')
            }

            let numb=Number(prompt('enter you number, please '));
                 if( numb % 2 === 0){
                    console.log('it is even')
                 }
                 else{
                    console.log('it is odd')
                 }*/

        /*let name='mai'
        function greet(){
           let name='mona' 
           return name
        }
        console.log(name)
        console.log(greet())
          
        function checkmun(num){
            if(num){
                var numb =0;
                console.log(numb)
            }
            console.log(numb)
        }
       checkmun(1)*/

       /*let sum = (x , y) => x+y ;
       console.log(sum(12,11))

       let greet = (name='user') => `hello ${name}`;
       console.log(greet());
       console.log(greet('mai'));

        let max= (num1,num2) => Math.max(num1,num2);
        console.log(max(9,15))*/

        let car = {
            brand:'toyota',
            model:'corolla',
            year:2020,
            color:'red',
            person : {
                name:'mai',
                age:20,
            },
            greet: function (name) {
                return `hello ${name}`
            },
            students : [
                {
                    name :'mai' , grade : 50
                },
                {
                    name :'maha' , grade : 40
                },
                {
                    name :'maria' , grade : 50
                },
            ]
           
            }
        
        console.log(car.brand)
        console.log(car['brand'])
        
        for(let i=0 ; i< car.students.length ; i++){
            console.log(car.students[i])
        }

        }    
    
