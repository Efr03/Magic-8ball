const userName= 'Efrain'

const userQuestion= 'Will Arsenal win the Premier league'

const randomNumber= Math.floor(Math.random() * 8)

const eightBall='';



if( userName === "Efrain"){
    console.log(`Hello ${userName}`);
    console.log(`${userName} wants to know if ${userQuestion}`);
} else{
    console.log('Hello');
}if(randomNumber===0){
    console.log('It is decidedly so');
} if(randomNumber===1){
    console.log('Cannot predict now');
} if(randomNumber===2){
    console.log('It is certain');
}if (randomNumber===3){
    console.log('do not count on it');
}if(randomNumber===4){
    console.log('Signs point to yes');
}if(randomNumber===5){
    console.log('Outlook not so good')
}if(randomNumber===6){
    console.log('Reply hazy try again');
}if (randomNumber===7){
    console.log('My sources say no');
}if (randomNumber===8){
    console.log('You wish')
}
console.log(eightBall);
