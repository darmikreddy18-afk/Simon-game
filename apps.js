let started=false;
let arr=[];
let y=0;
let level=0;
let btn=document.querySelector(".boxes");
let disp=document.querySelector("h4");
let score=document.querySelector("h3");
let topscore=0;
function randcolor(){
    let x=Math.floor((Math.random()*4))+1;
    if(x==1){
        return "one";
    }
    else if(x==2){
        return "two";
    }
    else if(x==3){
        return "three";
    }
    else{
        return "four";
    }

    

}

function reset(){
    arr=[];
    started=false;
    y=0;
    level=0;
    disp.innerText = "Sorry you went wrong, please click any button to start again";

}
function blink(id){
     
    let curr=document.querySelector(`#${id}`);
    if (!curr) {
        console.log("No element found for id:", id);
        return;
    }
    curr.style.opacity="1";
    setTimeout(function(){
        curr.style.opacity="0.6";
    },300);
}

    

    function nextlevel(){
        y=0;
        level++;
        disp.innerText="Level "+level;
        let colo=randcolor();
        arr.push(colo);
         blink(colo);



    }

    


       
    
            
    btn.addEventListener("click",function(event){
    
    if(event.target.nodeName=="BUTTON"){
        let x = event.target.id;
        if(!started){
            started=true;
            arr=[];
            y=0;
            level=0;
            nextlevel();
            return;

            

            
        }
       
        if(arr[y]!=x){
            topscore=Math.max(topscore,level-1);
            score.innerText="Top score is: "+topscore;
            reset();
            return;



        }

        y++;
        if(y==arr.length){
        setTimeout(function () {
            nextlevel();
        }, 500);
    }
    }
    
    
})
    
    




