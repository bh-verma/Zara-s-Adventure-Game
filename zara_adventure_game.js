//function restart(){
    let gameOver=document.getElementById("gameOverScreen");
    gameOver.style.visibility="hidden";
    gameOver.style.display="none";
    function bark(){
    let woof=document.querySelector("audio");
    woof.play();
//     let woof=document.createElement("audio");
//     woof.setAttribute("id","audio");
//     woof.setAttribute('src','./dog-bark-effect-382711.mp3');
//     woof.play();
//     body.removeChild(document.getElementById("audio"));
}
let n=(Math.floor(Math.random()*(7-4+1)))+4;
let treatX=[];
let treatY=[];
//let treatAll=[]
for(let i=1;i<=n;i++){
    let minX=100,maxX=1280;
    let minY=100,maxY=500;
    posX=Math.floor(Math.random()*(maxX-minX+1))+minX;
    posY=Math.floor(Math.random()*(maxY-minY+1))+minY;
    // math function explaination:
    // max-min the 0,difference-1 is the range where u should generate a random number
    // then +1 so it becomes 1,difference
    // then math.floor to remove decimals
    // add min to make it between the max and min range instead of 1,diff
    treatX.push(posX);
    treatY.push(posY);
    let treat=document.createElement("div");
    treat.setAttribute("class","treat");
    treat.setAttribute("id","treat"+i);
    treat.style.top=posY+"px";
    treat.style.left=posX+"px";
    document.getElementById("playground").appendChild(treat);
    // let obj={x:posX, y:posY, el:treat};
    // treatAll.push(obj);
}

let inx=0;
let score = document.querySelector("#count");
score.innerHTML=inx;
const zara=document.getElementById("zara");
const playground=document.getElementById("playground");
let x=0;//distance from left
let y=0;//distance from top

let timer=document.getElementById("timer");
let k=60;
for(let i=0;i<=60;i++){
    setTimeout(()=>{
        let time;
        if(k<10){
            time=` 00:0${k}`;}
        else if(k==60){
            time=` 01:00`;}
        else{
            time=` 00:${k}`;}
            
        if(k==0 || inx==n){
            if(inx==n){
                let gameOver=document.getElementById("gameOverScreen");
                gameOver.style.visibility="visible";
                gameOver.style.display="flex";
                let status=document.getElementById("status");
                status.innerHTML=`YOU WON`;
                let score=document.getElementById("score");
                score.innerHTML=`Your score is : ${inx}`;
                k=0;
            }
            else{
                let gameOver=document.getElementById("gameOverScreen");
                gameOver.style.visibility="visible";
                gameOver.style.display="flex";
                let status=document.getElementById("status");
                status.innerHTML="YOU LOST TIME UP !";
                let score=document.getElementById("score");
                score.innerHTML=`Your score is : ${inx}`;
                k=0;
            }
        }
        timer.innerHTML=`${time}`;
        --k;
    },i*1000);
}

document.addEventListener("keydown",function(event){
    let keyPressed=event.key;
    if(keyPressed=="ArrowLeft"){
        x-=20;
    zara.style.left=x+"px";
    }
    else if(keyPressed=="ArrowRight"){
        x+=20;
        zara.style.left=x+"px";
    }
    else if(keyPressed=="ArrowDown"){
        y+=20;
        zara.style.top=y+"px";
    }
    else if(keyPressed=="ArrowUp"){
        y-=20;
        zara.style.top=y+"px";
    }
    //boundary alerts
    if(x<0){
        x+=20;
        alert("Zara can't move further left");
    }
    else if(x>1380){
        x-=20;
        alert("Zara can't move further right");
    }
    else if(y<0){
        y+=20;
        alert("Zara can't move further up");
    }
    else if(y>500){
        y-=20;
        alert("Zara can't move further down");
    }
    //EITHER YOU CAN USE THIS APPROACH --- OR YOU CAN MAKE AN ARRAY TREAT AND PUSH OBJECT OF ALL THE 
    //TREAT ELEMENTS INTO THAT OBJECT AND PUSH THAT OBJECT INTO THE TREAT ARRAY
    //collision 
    let zaraW=x+100; //zara rigth edge
    let zaraH=y+200; //zara bottom edge
    for(let i=0;i<treatX.length;i++){
        let treatW=treatX[i]+90; //treat bottom edge
        let treatH=treatY[i]+90; //treat right edge
        //no collision onli if : 4 conditions : all are false there must be collision
        //collision if ANY is TRUE
        //zara right edge < treat left edge
        //zara left edge >treat right edge
        //zara top egde > treat bottom edge 
        //zara bottom edge < treat top edge
        if(!((zaraW<treatX[i]+20) || (x+20>treatW-20) || (y+50>treatH-20) || (zaraH<treatY[i]+20))){
            let id="treat"+(i+1);
            let treat=document.getElementById(id);
    //we need an if check because without it --- IDs and loop index can get out of sync
    //"treat2" might already be removed → getElementById("treat2") = null
    //removeChild(null) throws an error
            if(treat){ 
                playground.removeChild(treat);
                inx++;
                score.innerHTML=inx;
                bark();
            }
       }
   }
   //----------------------------------- There is still some issue with the below code approach ----------------------------------
//    let zaraR=x+100;
//    let zaraB=y+200;
//    let zaraT=y;
//    let zaraL=x;
//    for(let i=0;i<treatAll.length;i++){
//     // if(treatAll[i].el){ --- SOLUTION is wrong because the element exists in the array 
//     // has been removed from the dom but is present in the array, so if check adn else continue is useless
//     // PROBLEMS :  
//     // here in the element has been removed but while zara is in the range of the element 
//     // it keeps throwing the error of the node to be removed is not a child / maybe because the node doesnt exist anymore 
//     // and it is still checking the overlap conition but it has aldready been removed
//     // as soon as we get out of the range of the node there are no errors 
//     // when the next node is touched by zara it works fine once removes the node
//     // the while zara is in the range of the node it keeps giivig that error wrt the removed node

//     // CORRECT FIX : 
//     let treatR=treatAll[i].x+70;
//     let treatB=treatAll[i].y+70;
//     // using x,y,treatAll[i].x and treatAll[i].y lead to false collision for the top and left sides sometimes 
//     // so better to make a new variable zaraL zaraT treatL and treatT with less values the actual 
//     // so that it actually fells like eating and collision
//     if(!((zaraR<treatAll[i].x) || (zaraT>treatR) || (zaraB<treatAll[i].y) || (zaraL>treatB))){
//         // 1) either u mark the element part of the eaten treat as null and then if check
//         if(treatAll[i].el){
//             playground.removeChild(treatAll[i].el);
//             treatAll[i].el=null;
//             inx++;
//             console.log(inx);
//             score.innerHTML=inx;
//         }

//         // // 2) remove that particular treat from the array
//         // playground.removeChild(treatAll[i].el);
//         // treatAll.splice(i,1); //delete 1 element starting from i - the current selected treat index
//         // inx++;
//         // score.innerHTML=inx;
//         // }

//         //3 or you can add a collected key to te objects of treatAll array and make it true and false
//     // }
//     // else{
//     //     continue;
//     // }
   }
//}
//}
)

// }

// function first(){
//     restart();
// }

// WHAT IS LEFT ????
// ADDING BUGS