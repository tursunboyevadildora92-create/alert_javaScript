 alert('salom')

 prompt('ismingiz')
 prompt('familyangiz')
 prompt('otangizning ismi')
 prompt('onangizning ismi')
 prompt('yoshingiz')

 console.log('salom');


//  let ism = 'dildora'
//  let yosh = 14

//  console.log(ism,yosh)


//  let ism ='dildora'
//  let familya ='tursunboyeva'

//  let nothing ='ism = familya'
//  console.log(nothing);

//  let ism ='dildora'
//  let natija =ism[0]
//  console.log(natija);

//  let natija = ism.length + 2
//  console.log(natija);


// let ismingiz = prompt('ismingiz')
//  let familyangiz = prompt('familyangiz')
//  let natija = ismingiz + ' ' + familyangiz
//  alert (natija)
//  console.log(ismlar);

//  ismingizlar.unshift('salom')
//  ismlar.pop()
//  ismlar.shift()
//  let ismlar = ['dildora', 'dinara', 'mohira', 'xolida', 'risolat', ]

















// let val = 'Hello'

//  function text(val, val2){
//      console.log(val, val2);
//  }

//  text('Hello', 'How are you')



// let ism = prompt('ismingiz') 

//  let familya = prompt('familyangiz')


// function  girl(ism, familya){
//     console.log(ism, familya);
    
// }

// girl('dildora', 'tursunboyeva')




// Arrow function

//   let ism = prompt('ismingiz') 

//  let familya = prompt('familyangiz')

//  let ism2 = function(a, b){
//     console.log(a, b);
    
//  } 


//  ism2(ism, familya)



//  function dildora(ism, ism2){
//     console.log(ism, ism2);
    
//  }

//  dildora('dinara', 'mohira')


//   let son = +prompt('son kiriting') 
//   let bol = +prompt('bo`luvchi kiriting')

//  function dildora(son, bol){
//   let natija = (son + 20) / bol
//  console.log(natija);
//  }
//  dildora('son', 'bol')


// Arrow function

//   let son = +prompt('son kiriting') 
//   let bol = +prompt('bo`luvchi kiriting`')

// let son2 = function(son, bol){
//     let natija = (son + 20) / bol
//     console.log(natija);
    
// }

// son2(son, bol)
 
// ////////////////////////////////////  FOR   //////////////////////////////////////
  
// let ismlar = ['dinara', 'dildora', 'mohira']

// for( let d = 0; d < ismlar.length; d++){
//   console.log(ismlar[d] + 'm');
  
// }

// ////////////////////////////////////  OBJEKT  /////////////////////////////////////

// let user = [
// {
// name: "dildora",
// Familya: "tursunboyeva",
// age: 14,
// id: 1

// }
// {
// name: "dinara",
// Familya: "tursunboyeva",
// age: 18,
// id: 2
// }

// ]

// console.log(user[1].name);



// let users = [
//      {ism: 'dildora', familya: 'tursunboyeva', yosh: 14},
//      {ism: 'dinara', familya: 'tursunboyeva', yosh: 18},
//      {ism: 'xolida', familya: 'tursunboyeva', yosh: 22},
//      {ism: 'mohira', familya: 'tursunboyeva', yosh: 9},
//      {ism: 'munisa', familya: 'boboxonava', yosh: 10},


// ]

// for( let d = 0; d < users.length; d++){
//    console.log(users[d].ism);
//  console.log(users[d].familya);
//  }


// users.forEach(function(item){
// console.log(item.ism);

// })


// let dildora = users.map(function(d){
// return d.ism + 't'

// })

// console.log(dildora);


//  let numb = [23, 31, 41, 53, 2, 15, 89, 60, 79, 86]
// let son = numb.filter(function(d){
//      return d < 50
// })

// console.log(son);



// let number1 = +prompt('son kiriting')
// numb.push(number1)

// let son = numb.filter(function(d){ return d < 20 })
// let son2 = numb.filter(function(d){ return d > 20 })

// console.log(son, 'son 20 dan kichik');
// console.log(son2, 'son 20 dan katta');