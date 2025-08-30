
const romanTointeger = (str) =>{
    let add = 0 ;
    let roman = {
 I : 1,
 V : 5,
 X : 10,
 L : 50,
 C : 100,
 D : 500,
 M : 1000,
    }

    for(let i=0; i<str.length; i++){
        let curr = roman[str[i]] ;
        let next = roman[str[i+1]] ;

       
        if (next && curr < next) {
            add  -= roman[str[i]]  ;
        }else{
            add +=roman[str[i]]  ;
        }
    }

    return add ;

}

let ans = romanTointeger("MCMXCIV") ;
console.log(ans);
