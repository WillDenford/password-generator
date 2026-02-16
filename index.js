const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z","a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", "0", "1", "2", "3", "4", "5", "6", "7", "8", "9","~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?",
"/"];

let passwordLength = 15
let autoPasswordOne = document.getElementById("random-password-one")
let autoPasswordTwo = document.getElementById("random-password-two")

function randomPasswordCharacter(){
   let randomNumber = Math.floor(Math.random() * characters.length)
   return characters[randomNumber]
 
}

//console.log( randomPasswordCharacter() )

function createPassword(){
    let randomPassword = ""

    for (let i = 0; i < passwordLength; i++){
       randomPassword += randomPasswordCharacter()
    }
    return randomPassword
}

function generateRandomPassword(){
    autoPasswordOne.textContent = createPassword()
    autoPasswordTwo.textContent = createPassword()
}

const randomPassword1 = generateRandomPassword()
const randomPassword2 = generateRandomPassword()
 
console.log(randomPassword1)
console.log(randomPassword2)
 

