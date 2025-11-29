const display = document.getElementById('display');

function appendToDisplay(input){
    display.value += input ;
}

function clearDisplay(){
    display.value = "";
}
function calculate(){
       try{
        display.value = eval(display.value);
    }
    catch(error){
        display.value = "Error";
    }
}

function shownav(){
            let sidebar = document.querySelector('.nav')
            sidebar.style.display = 'block'
        }
        function hidenav(){
            let sidebar = document.querySelector('.nav')
            sidebar.style.display = 'none'
        }


        function light(){
            document.body.style.backgroundColor='white'
            let keys = document.getElementById('keys');
            keys.style.backgroundColor='rgb(86, 88, 88)'
          let calla = document.querySelector('#calculator');
          calla.style.border='2px solid black';
          let dis = document.getElementById('calculator')
          dis.style.backgroundColor='rgb(86, 88, 88)'
          
        
        }

         function dark(){
            document.body.style.backgroundColor='#111'
           let keys = document.getElementById('keys');
            keys.style.backgroundColor='rgb(0, 0, 0)'
            let dis = document.getElementById('calculator')
          dis.style.backgroundColor='rgb(0,0,0)'
           let calla = document.querySelector('#calculator');
          calla.style.border='2px solid rgb(121, 219, 252)';

        }